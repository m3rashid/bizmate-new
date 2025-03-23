export type PaginationType = {
  limit: number;
  count: number;
  totalDocs: number;
  page: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};
export type PaginationResponse<T> = PaginationType & { docs: Array<T> };
