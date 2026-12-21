import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Unește clasele Tailwind fără dubluri (cerut de componentele Magic UI din components/ui). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
