export interface PaginatedResult<T> {
  results: T[];
  page: number;
  size: number;
  total: number;
}
