import type { ZodType } from "zod";
import {
  STORAGE_KEYS,
  STORAGE_STATUS,
} from "@/features/ensaio/constants/storage";

function clearStoredValue(storageKey: string): { code: string; data: null; message: string | null} | null {
  try {
    window.localStorage.removeItem(storageKey);
    return {
      code: STORAGE_STATUS.SUCCESS,
      data: null,
      message: null,
    };
  } catch (error) {
    console.error(
      `Erro ao limpar localStorage para chave '${storageKey}':`,
      error,
    );
    return {
      code: STORAGE_STATUS.REMOVE_ERROR,
      data: null,
      message: "Não foi possível limpar os dados salvos.",
    };
  }
}


export const ensaioStorageService = {
  load<T>(
    initialValue: T,
    schema: ZodType<T>,
    storageKey: string = STORAGE_KEYS.GENERAL,
  ): { code: string; data: T; message: string | null; canSave: boolean | false } {
    if (typeof window === "undefined") {
      return { code: STORAGE_STATUS.NOT_FOUND, data: initialValue, message: null, canSave: false };
    }

    let storedValue: string | null;

    try {
      storedValue = window.localStorage.getItem(storageKey);
    } catch (error) {
      console.error(
        `Erro ao ler localStorage para chave '${storageKey}':`,
        error,
      );
      return {
        code: STORAGE_STATUS.READ_ERROR,
        data: initialValue,
        message: "Não foi possível ler os dados salvos do ensaio. Os valores iniciais serão usados nesta sessão.",
        canSave: false,
      };
    }

    if (storedValue === null) {
      return {
        code: STORAGE_STATUS.NOT_FOUND,
        data: initialValue,
        message: null,
        canSave: true,
      };
    }

    let parsedValue: unknown;
    try {
      parsedValue = JSON.parse(storedValue);
    } catch (error) {
      console.error(
        `Erro ao interpretar dados salvos para chave '${storageKey}':`,
        error,
      );
      const clearError = clearStoredValue(storageKey);
      return {
        code: STORAGE_STATUS.INVALID_DATA,
        data: initialValue,
        message: `Os dados salvos do ensaio estavam inválidos e foram descartados; o formulário foi reiniciado.${clearError ?? ""}`,
        canSave: false,
      };
    }

    const result = schema.safeParse(parsedValue);
    if (!result.success) {
      console.error(
        `Dados salvos incompatíveis para chave '${storageKey}':`,
        result.error,
      );
      const clearError = clearStoredValue(storageKey);
      return {
        code: STORAGE_STATUS.INVALID_DATA,
        data: initialValue,
        message: `Os dados salvos do ensaio estavam incompatíveis e foram descartados; o formulário foi reiniciado.${clearError ?? ""}`,
        canSave: false,
      };
    }

    return { code: STORAGE_STATUS.SUCCESS, data: result.data, message: null, canSave: true };
  },

  save<T>(
    value: T,
    storageKey: string = STORAGE_KEYS.GENERAL
  ): { code: string; data: null; message: string | null; canSave?: boolean | false } | null {
    if (typeof window === "undefined") return null;

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(value));
      return {
        code: STORAGE_STATUS.SUCCESS,
        data: null,
        message: null,
        canSave: true,
      };
    } catch (error) {
      console.error(
        `Erro ao salvar localStorage para chave '${storageKey}':`,
        error,
      );
      return {
        code: STORAGE_STATUS.WRITE_ERROR,
        data: null,
        message: "Não foi possível salvar os dados.",
        canSave: false,
      };
    }
  },

  clear(storageKey: string = STORAGE_KEYS.GENERAL): { code: string; data: null; message: string | null } | null {
    if (typeof window === "undefined") return null;

    return clearStoredValue(storageKey);
    
  },
};

export default ensaioStorageService;
