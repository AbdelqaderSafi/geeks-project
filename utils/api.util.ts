import { paginationMeta } from "../@types";

export type calculatePaginationMetaParms = {
  page: number;
  limit: number;
  totalRecords: number;
};
export const calculatePagination = ({
  page,
  limit,
  totalRecords,
}: calculatePaginationMetaParms): paginationMeta => {
  const totalPages = Math.ceil(totalRecords / limit);
  return {
    page,
    limit,
    totalRecords,
    totalPages,
  };
};
