import { useState } from "react";

export default function usePagination(items, itemsPerPage = 10) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(items.length / itemsPerPage);
  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;

  const currentItems = items.slice(start, end);

  return {
    currentItems,
    currentPage,
    totalPages,
    setCurrentPage,
    start,
    end
  };
}
