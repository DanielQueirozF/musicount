import { parseISO } from "date-fns"

/**
 * Validação de comprimento de string
 */
export const MAX_STRING_LENGTH = 255
export const MAX_LOCALIDADE_LENGTH = 100
export const MAX_NAME_LENGTH = 100

export function validateString(value: string, maxLength: number = MAX_STRING_LENGTH): string {
  if (typeof value !== "string") return ""
  return value.slice(0, maxLength)
}

/**
 * Validação de número com limite
 * 
 * Função unificada para validação de todos os inputs numéricos do sistema.
 * Aceita tanto strings quanto números, retornando sempre um número validado.
 * 
 * @param value - String ou número a ser validado
 * @param min - Valor mínimo permitido (padrão: 0)
 * @param max - Valor máximo permitido (padrão: 9999)
 * @returns Número validado dentro do intervalo [min, max]
 * 
 * Exemplos:
 * - validateNumber("") → 0
 * - validateNumber("150") → 150
 * - validateNumber("10000", 0, 9999) → 9999
 * - validateNumber(NaN) → 0
 */
export function validateNumber(value: number | string, min: number = 0, max: number = 999): number {
  let num: number
  
  if (typeof value === "string") {
    if (value === "") return 0
    num = Number(value)
    if (Number.isNaN(num)) return 0
  } else {
    num = typeof value === "number" ? value : 0
  }
  
  return Math.max(min, Math.min(max, num))
}

/**
 * Validação de data
 */
export function validateDate(dateString: string): boolean {
  if (!dateString) return false
  const date = parseISO(dateString)
  return !Number.isNaN(date.getTime())
}

/**
 * Formata data para exibição
 */
export function formatDate(dateString: string): string {
  try {
    const date = parseISO(dateString)
    if (!validateDate(dateString)) return "Data inválida"
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    })
  } catch {
    return "Data inválida"
  }
}

/**
 * Sanitiza string para PDF (remove caracteres problemáticos)
 */
export function sanitizeForPDF(text: string): string {
  if (typeof text !== "string") return ""
  return text
    .replace(/[\x00-\x1F\x7F]/g, "") // Remove caracteres de controle
    .slice(0, MAX_STRING_LENGTH)
    .trim()
}

/**
 * Divide array em chunks sem alterar original
 */
export function chunkArray<T>(array: T[], size: number): T[][] {
  const chunks: T[][] = []
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size))
  }
  return chunks
}
