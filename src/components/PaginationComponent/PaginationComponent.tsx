import React from "react";
import Pagination from "@mui/material/Pagination";

interface PaginationProps {
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
}

const PaginationComponent = ({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) => {
  return (
    <div className="w-full">
      <Pagination
        count={totalPages}
        page={currentPage}
        onChange={(_, value) => onPageChange?.(value)}
        size="large"
        className="mx-auto w-max"
        sx={{
          "& .MuiPaginationItem-root": {
            color: "#000",
            borderColor: "#EAEAEA",
          },
          "& .Mui-selected": {
            backgroundColor: "#000 !important",
            color: "#fff",
            "&:hover": {
              backgroundColor: "#444",
            },
          },
        }}
      />
    </div>
  );
};

export default PaginationComponent;
