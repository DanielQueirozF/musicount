"use client"

import { useCallback, useEffect, useState } from "react"
import type { ZodType } from "zod"
import { useRef } from "react"

import { STORAGE_KEYS , STORAGE_STATUS} from "@/features/ensaio/constants/storage"
import { ensaioStorageService } from "@/features/ensaio/services/ensaio-storage.service"

const SECTION_STORAGE_KEYS = {
  general: STORAGE_KEYS.GENERAL,
  musicians: STORAGE_KEYS.MUSICIANS,
  comparecimento: STORAGE_KEYS.COMPARECIMENTO,
  complementos: STORAGE_KEYS.COMPLEMENTOS,
} as const;

type EnsaioSection = keyof typeof SECTION_STORAGE_KEYS;

export function useEnsaioPersistence<T>(
  key: EnsaioSection,
  initialValue: T,
  schema: ZodType<T>,
) {
  const storageKey = SECTION_STORAGE_KEYS[key];
  const [formData, setFormData] = useState(initialValue)
  const [canSave, setCanSave] = useState(false)
  const [isReady, setIsReady] = useState(false)

  const [loadError, setLoadError] = useState<string | null>(null)
  const [saveError, setSaveError] = useState<string | null>(null)

  const skipSaveRef = useRef<{ value: T } | null>(null);

  useEffect(() => {
    setIsReady(false);  

    const result = ensaioStorageService.load(
      initialValue,
      schema,
      storageKey,
    );

    skipSaveRef.current = { value: result.data };

    setFormData(result.data);
    setLoadError(result.message);
    setCanSave(result.canSave);
    setIsReady(true);
  }, [initialValue, schema, storageKey]);


  useEffect(() => {
    if (!isReady || !canSave) return;

    const skippedValue = skipSaveRef.current;

    if (skippedValue) {
      skipSaveRef.current = null;

      if (Object.is(skippedValue.value, formData)) {
        return;
      }
    }

    const result = ensaioStorageService.save(formData, storageKey);

    setSaveError(result.message);

    if (result.code === STORAGE_STATUS.SUCCESS) {
      setLoadError(null);
    }
  }, [formData, storageKey, isReady, canSave]);

  const resetForm = useCallback(() => {
    const result = ensaioStorageService.clear(storageKey);

    if (result.code !== STORAGE_STATUS.SUCCESS) {
      setSaveError(result.message);
      return;
    }

    skipSaveRef.current = { value: initialValue };

    setCanSave(true);
    setSaveError(null);
    setLoadError(null);
    setFormData(initialValue);
  }, [initialValue, storageKey]);

  return {
    formData,
    setFormData,
    resetForm,
    isReady,
    persistenceError: saveError ?? loadError,
  }
}
