import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function resolveNames(
  text: string,
  wifeName: string | undefined,
  husbandName: string | undefined,
): string {
  return text
    .replace(/\{wife_name\}/gi, wifeName || "Wife")
    .replace(/\{husband_name\}/gi, husbandName || "Husband");
}
