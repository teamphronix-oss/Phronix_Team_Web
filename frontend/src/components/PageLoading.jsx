// Shown while the code of a page loads.
export default function PageLoading() {
  return (
    <div className="page-loading" role="status">
      <svg className="drawn-mark" aria-hidden="true">
        <use href="#phoenix-lines" />
      </svg>
      <span className="visually-hidden">Loading</span>
    </div>
  );
}
