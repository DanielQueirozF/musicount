"use client"

import { useCallback, useEffect, useState } from "react"
import type { ZodType } from "zod"

import { STORAGE_KEYS } from "@/features/ensaio/constants/storage"
import { ensaioStorageService } from "@/features/ensaio/services/ensaio-storage.service"

const SECTION_STORAGE_KEYS: Record<string, string> = {
  general: STORAGE_KEYS.GENERAL,
  musicians: STORAGE_KEYS.MUSICIANS,
  comparecimento: STORAGE_KEYS.COMPARECIMENTO,
  complementos: STORAGE_KEYS.COMPLEMENTOS,
}

export function useEnsaioPersistence<T>(
  key: string,
  initialValue: T,
  schema: ZodType<T>,
) {
  const storageKey = SECTION_STORAGE_KEYS[key] ?? key
  const [formData, setFormData] = useState(initialValue)
  const [loadedKey, setLoadedKey] = useState<string | null>(null)
  const [canSave, setCanSave] = useState(false)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [saveError, setSaveError] = useState<string | null>(null)

  useEffect(() => {
    let isActive = true

    void Promise.resolve().then(() => {
      if (!isActive) return
      const result = ensaioStorageService.load(initialValue, schema, storageKey)
      setFormData(result.data)
      setLoadError(result.message)
      setCanSave(result.canSave)
      setLoadedKey(key)
    })

    return () => {
      isActive = false
    }
  }, [key, storageKey, initialValue, schema])

  useEffect(() => {
    if (loadedKey !== key || !canSave) return

    let isActive = true
    void Promise.resolve().then(() => {
      if (!isActive) return
      setSaveError(ensaioStorageService.save(formData, storageKey)?.message ?? null)
    })

    return () => {
      isActive = false
    }
  }, [formData, key, storageKey, loadedKey, canSave])

  const resetForm = useCallback(() => {
    ensaioStorageService.clear(storageKey)
    setFormData(initialValue)
  }, [initialValue, storageKey])

  return {
    formData,
    setFormData,
    resetForm,
    persistenceError: saveError ?? loadError,
  }
}
