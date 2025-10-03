import { useMediaQuery } from "@/modules/shared/hooks/use-media-query";

export function useSm() {
  return useMediaQuery("(min-width: 640px)");
}

export function useMd() {
  return useMediaQuery("(min-width: 768px)");
}

export function useLg() {
  return useMediaQuery("(min-width: 1024px)");
}

export function useXl() {
  return useMediaQuery("(min-width: 1280px)");
}

export function use2xl() {
  return useMediaQuery("(min-width: 1536px)");
}
