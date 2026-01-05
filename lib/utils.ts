import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { Inter, JetBrains_Mono } from "next/font/google";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const fontInter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const fontJetBrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});
