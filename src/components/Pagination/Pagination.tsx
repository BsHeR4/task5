import { Pagination as BSPagination } from "react-bootstrap";
import './Pagination.css'

const Pagination = ({
  totalPages,
  currentPage,
  setCurrentPage,
}: {
  totalPages: number;
  currentPage: number;
  setCurrentPage: (value: number) => void;
}) => {
  const changePage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const buildPagination = () => {

    if (!totalPages || totalPages <= 0) return [];

    const SHOW_ALL_THRESHOLD = 6;
    if (totalPages <= SHOW_ALL_THRESHOLD) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    if (currentPage <= 3) {
      return [1, 2, 3, "...", totalPages];
    } else if (currentPage >= totalPages - 2) {
      return [1, "...", totalPages - 2, totalPages - 1, totalPages];
    } else {
      return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
    }
  };

  const pages = buildPagination();

  if (!pages.length) return null;

  return (
    <BSPagination className="justify-content-center pt-5 gap-2 pagination">
      <BSPagination.Prev
        disabled={currentPage === 1}
        onClick={() => changePage(currentPage - 1)}
      />

      {pages.map((p, index) => {
        if (p === "...") {
          return <div className="d-flex justify-content-center align-items-center break" key={`ell-${index}`}>...</div>;
        }

        return (
          <BSPagination.Item
            key={`p-${p}`}
            active={currentPage === p}
            onClick={() => changePage(p as number)}
          >
            {p}
          </BSPagination.Item>
        );
      })}

      <BSPagination.Next
        disabled={currentPage === totalPages}
        onClick={() => changePage(currentPage + 1)}
      />
    </BSPagination>
  );
};

export default Pagination;
