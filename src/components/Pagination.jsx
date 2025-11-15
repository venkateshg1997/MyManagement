import React from "react";

export default function Pagination({ total, perPage, current, setPage }) {
  const pages = Math.ceil(total / perPage);

  return (
    <div className="pagination">
      {Array.from({ length: pages }, (_, i) => (
        <button
          key={i}
          className={current === i + 1 ? "active" : ""}
          onClick={() => setPage(i + 1)}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}
