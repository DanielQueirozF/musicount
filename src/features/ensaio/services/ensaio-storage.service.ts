import type { ZodType } from "zod";
import {
  STORAGE_KEYS,
  STORAGE_STATUS,
  type StorageStatus
} from "@/features/ensaio/constants/storage";



function clearStoredValue(storageKey: string): { code: StorageStatus; data: null; message: string | null} {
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
  ): { code: StorageStatus; data: T; message: string | null; canSave: boolean | false } {
    if (typeof window === "undefined") {
      return { 
        code: STORAGE_STATUS.UNAVAILABLE,
        data: initialValue,
        message: null,
        canSave: false 
      };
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
      const clearResult = clearStoredValue(storageKey);
      return {
        code: STORAGE_STATUS.INVALID_DATA,
        data: initialValue,
        message: clearResult.code === STORAGE_STATUS.SUCCESS
            ? "Os dados salvos estavam inválidos e foram descartados. O formulário foi reiniciado."
            : "Os dados salvos estavam inválidos, mas não foi possível removê-los.",
        canSave: clearResult.code === STORAGE_STATUS.SUCCESS,
      };
    }

    const result = schema.safeParse(parsedValue);
    if (!result.success) {
      console.error(
        `Dados salvos incompatíveis para chave '${storageKey}':`,
        result.error,
      );
      const clearResult = clearStoredValue(storageKey);
      return {
        code: STORAGE_STATUS.INVALID_DATA,
        data: initialValue,
        message: clearResult.code === STORAGE_STATUS.SUCCESS
            ? "Os dados salvos estavam inválidos e foram descartados. O formulário foi reiniciado."
            : "Os dados salvos estavam inválidos, mas não foi possível removê-los.",
        canSave: clearResult.code === STORAGE_STATUS.SUCCESS,
      };
    }

    return { 
      code: STORAGE_STATUS.SUCCESS, 
      data: result.data, 
      message: null, 
      canSave: true 
    };
  },

  save<T>(
    value: T,
    storageKey: string = STORAGE_KEYS.GENERAL
  ): { code: StorageStatus; data: null; message: string | null; canSave?: boolean | false } {
    if (typeof window === "undefined"){
      return { 
        code: STORAGE_STATUS.UNAVAILABLE,
        data: null,
        message: null,
      };
    }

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

  clear(storageKey: string = STORAGE_KEYS.GENERAL) {
    if (typeof window === "undefined") {
      return { 
        code: STORAGE_STATUS.UNAVAILABLE,
        data: null,
        message: null,
      };
    }

    return clearStoredValue(storageKey);
    
  },
};

export default ensaioStorageService;
