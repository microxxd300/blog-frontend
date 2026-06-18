export default function Pagination({ pagination, onPageChange }) {
  if (!pagination || pagination.total_pages <= 1) return null;

  const { page, total_pages, next, previous } = pagination;

  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        type="button"
        className="pagination__btn"
        disabled={!previous}
        onClick={() => onPageChange(page - 1)}
      >
        ← Newer
      </button>

      <span className="pagination__status">
        Page {page} of {total_pages}
      </span>

      <button
        type="button"
        className="pagination__btn"
        disabled={!next}
        onClick={() => onPageChange(page + 1)}
      >
        Older →
      </button>
    </nav>
  );
}
