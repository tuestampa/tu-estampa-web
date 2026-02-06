import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, formatDistance, parse } from "date-fns";
import { es } from "date-fns/locale";
import { PaginatedResult } from "./dtos/paginated-result";
import { Criteria, Sort } from "./util/criteria";
import { Discount, ProductDetail } from "../products/dtos/product-dtos";
import { match, P } from "ts-pattern";
import { OrderBy } from "../products/components/ui/product-order-view-type-picker";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function calculateDiscountPercentage(
  initialPrice: number,
  discountPrice: number,
) {
  return Math.abs((discountPrice * 100) / initialPrice - 100);
}

export function calculateManufacturingDays(
  printingTechnique: {
    baseTime: number;
    occupation: number;
    dayFactor: number;
  },
  quantity: number,
): number {
  return Math.ceil(
    printingTechnique.baseTime +
      printingTechnique.occupation +
      printingTechnique.dayFactor * quantity,
  );
}

export function totalPagesForPaginatedResult<T>(
  result: PaginatedResult<T>,
  criteria?: Criteria,
) {
  return criteria?.size
    ? Math.floor(result.total / (criteria.size || result.total))
    : 0;
}

export function formatDate(
  date: string | number | Date,
  defaultFormat: string = "dd/MM/yyyy HH:mm:ss",
) {
  return format(date, defaultFormat);
}

export function parseDateFromDatetimeFormat(
  dateString: string,
  referenceDate: string | number | Date = new Date(),
) {
  return parse(dateString, "dd/MM/yyyy HH:mm:ss", referenceDate);
}

export function formatDateddMMyyyy(date: Parameters<typeof formatDate>[0]) {
  return formatDate(date, "dd/MM/yyyy");
}

export function formatDowMonthYear(date: string | number | Date) {
  return (
    format(date, "EEEE", { locale: es }) +
    " " +
    format(date, "dd") +
    " " +
    format(date, "MMMM", { locale: es }) +
    " de " +
    format(date, "yyyy")
  );
}

export function formatDistanceEs(date: string | number | Date) {
  return formatDistance(date, new Date(), { addSuffix: true, locale: es });
}

export const THREE_MB_SIZE = 1024 * 1024 * 3; // 3MB
export const FIVE_MB_SIZE = 1024 * 1024 * 5; // 5MB

export const FORM_ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

export function slugify(str: string) {
  str = str.replace(/^\s+|\s+$/g, ""); // trim leading/trailing white space
  str = str.toLowerCase(); // convert string to lowercase
  str = str
    .replace(/[^a-z0-9 -]/g, "") // remove any non-alphanumeric characters
    .replace(/\s+/g, "-") // replace spaces with hyphens
    .replace(/-+/g, "-"); // remove consecutive hyphens
  return str;
}

export function calculateSubTotal(data: {
  quantity: number;
  price: number;
}): number {
  return data.quantity * data.price;
}

export function calculateTotal({
  shippingPrice,
  ...data
}: {
  quantity: number;
  price: number;
  shippingPrice: number;
}): number {
  return calculateSubTotal(data) + shippingPrice;
}

export function formatMoney(value: number | string) {
  const finalValue = typeof value === "string" ? Number(value) : value;

  const ARGPesos = new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
  });

  return ARGPesos.format(finalValue);
}

export function getProductDiscountPrice(
  discount: Discount | null,
  quantity: number,
) {
  return match(discount)
    .returnType<number | null>()
    .with(null, () => null)
    .with({ type: "fixed", price: P.select() }, (price) => price)
    .with({ type: "quantity", thresholds: P.select() }, (thresholds) => {
      const matchedTreshold = [...thresholds]
        .sort((a, b) => b.quantity - a.quantity)
        .find((t) => quantity >= t.quantity);

      return !matchedTreshold ? null : matchedTreshold.price;
    })
    .exhaustive();
}

export function sortPriceListByPrice(
  prices: ProductDetail["prices"],
  direction: "asc" | "desc" = "asc",
): ProductDetail["prices"] {
  return [...prices].sort((a, b) => {
    return direction === "asc" ? a.price - b.price : b.price - a.price;
  });
}

export function sortPriceListByQuantity(
  prices: ProductDetail["prices"],
  direction: "asc" | "desc" = "asc",
): ProductDetail["prices"] {
  return [...prices].sort((a, b) => {
    return direction === "asc"
      ? a.quantity - b.quantity
      : b.quantity - a.quantity;
  });
}

export function sortPriceListByPriceFromLowestToHighest(
  prices: ProductDetail["prices"],
) {
  return sortPriceListByPrice(prices, "asc");
}

export function sortPriceListByPriceFromHighestToLowest(
  prices: ProductDetail["prices"],
) {
  return sortPriceListByPrice(prices, "desc");
}

export function getLowestPriceForQuantity(
  prices: ProductDetail["prices"],
  quantity: number,
): ProductDetail["prices"][number] | null {
  const matchedPrice = sortPriceListByPriceFromLowestToHighest(prices).find(
    (t) => quantity >= t.quantity,
  );

  return matchedPrice ?? null;
}

export function getProductMinQuantity(prices: ProductDetail["prices"]): number {
  const matchedPrice = sortPriceListByQuantity(prices, "asc")[0];
  return matchedPrice ? matchedPrice.quantity : 1;
}

export function orderByToSort(orderBy: OrderBy) {
  return match(orderBy)
    .returnType<Sort>()
    .with("relevance", () => ({ field: "createdAt", direction: "desc" }))
    .with("lowerPrice", () => ({ field: "price", direction: "asc" }))
    .with("greaterPrice", () => ({ field: "price", direction: "desc" }))
    .exhaustive();
}

export function exhaustiveSwitch(value: never): never {
  throw new Error(`Shouldn't get here: ${JSON.stringify(value)}`);
}

export function nullOn404Error(error: any) {
  console.error("[nullOn404Error]", error.response);
  if (error.response?.status === 404) {
    return null;
  }

  throw error;
}
