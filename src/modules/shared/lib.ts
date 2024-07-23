import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function calculateDiscountPercentage(
  initialPrice: number,
  discountPrice: number
) {
  return Math.abs((discountPrice * 100) / initialPrice - 100);
}
