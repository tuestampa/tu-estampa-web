import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { format } from "date-fns";
import { PaginatedResult } from "./dtos/paginated-result";
import { Criteria } from "./util/criteria";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function calculateDiscountPercentage(
  initialPrice: number,
  discountPrice: number
) {
  return Math.abs((discountPrice * 100) / initialPrice - 100);
}

export function totalPagesForPaginatedResult<T>(
  result: PaginatedResult<T>,
  criteria?: Criteria
) {
  return criteria?.size
    ? Math.floor(result.total / (criteria.size || result.total))
    : 0;
}

export function formatDate(
  date: string | number | Date,
  defaultFormat: string = "dd/MM/yyyy HH:mm:ss"
) {
  return format(date, defaultFormat);
}

export const THREE_MB_SIZE = 1024 * 1024 * 3; // 3MB

export const FORM_ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];
