export const STORAGE_KEYS = {
  GENERAL: "general_v2",
  MUSICIANS: "musicians_v2",
  COMPARECIMENTO: "comparecimento_v2",
  COMPLEMENTOS: "complementos_v2",
} as const;

export const STORAGE_STATUS = {
  SUCCESS: "SUCCESS",

  NOT_FOUND: "NOT_FOUND",

  INVALID_DATA: "INVALID_DATA",

  READ_ERROR: "READ_ERROR",
  WRITE_ERROR: "WRITE_ERROR",
  REMOVE_ERROR: "REMOVE_ERROR",

  UNAVAILABLE: "UNAVAILABLE",
} as const;

export type StorageStatus =
  (typeof STORAGE_STATUS)[keyof typeof STORAGE_STATUS];