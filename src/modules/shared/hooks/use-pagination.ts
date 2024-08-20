import { useCallback, useState } from "react";

type UsePaginationParams = {
  initialPage?: number;
  initialPerPage?: number;
};

export type UsePaginationReturn = ReturnType<typeof usePagination>;

export default function usePagination({
  initialPage = 1,
  initialPerPage = 10,
}: UsePaginationParams = {}) {
  const [page, setPage] = useState(initialPage);
  const [perPage, setPerPage] = useState(initialPerPage);
  const [numberOfItems, setNumberOfItems] = useState(0);

  const numberOfPages = Math.ceil(numberOfItems / perPage);
  const canGoToPrevPage = page > 1;
  const canGoToNextPage = page < numberOfPages;

  const goToPrevPage = useCallback(() => {
    if (canGoToPrevPage) {
      setPage((page) => page - 1);
    }
  }, [canGoToPrevPage]);

  const goToNextPage = useCallback(() => {
    if (canGoToNextPage) {
      setPage((page) => page + 1);
    }
  }, [canGoToNextPage]);

  const goToPage = useCallback(
    (page: number) => {
      if (page >= 1 && page <= numberOfPages) {
        setPage(page);
      }
    },
    [numberOfPages]
  );

  return {
    page,
    perPage,
    setPerPage,
    numberOfPages,
    canGoToPrevPage,
    canGoToNextPage,
    goToPrevPage,
    goToNextPage,
    goToPage,
    setNumberOfItems,
  };
}
