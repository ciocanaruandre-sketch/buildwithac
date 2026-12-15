"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Homepage-ul nou (pe /nou) își are propriul antet și subsol: cele vechi nu se arată acolo. Se scoate la lansare. */
export function AscundePeNou({ children }: { children: ReactNode }) {
  return usePathname()?.startsWith("/nou") ? null : children;
}
