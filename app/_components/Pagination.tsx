"use client";

import React from "react";

type PaginationProps = {
  currentPage?: number;
  totalPages?: number;
  onChange?: (page: number) => void;
  className?: string;
};

type IconProps = {
  className?: string;
};

const IconChevron: React.FC<IconProps> = ({ className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={18}
    height={18}
    viewBox="0 0 24 24"
    fill="none"
    className={className}
  >
    <path
      d="M9 6l6 6-6 6"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconDots: React.FC<IconProps> = ({ className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={18}
    height={18}
    viewBox="0 0 24 24"
    fill="none"
    className={className}
  >
    <path
      d="M5 12h.01M12 12h.01M19 12h.01"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const clamp = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(max, n));

type PageItem = number | "dots";

function getPages(current: number, total: number): PageItem[] {
  if (total <= 4) return Array.from({ length: total }, (_, i) => i + 1);

  const c = clamp(current, 1, total);

  if (c <= 2) return [1, 2, "dots", total];
  if (c >= total - 1) return [1, "dots", total - 1, total];

  return [1, "dots", c, total];
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage = 1,
  totalPages = 5,
  onChange,
  className = "",
}) => {
  const pages = getPages(currentPage, totalPages);

  const goTo = (p: PageItem) => {
    if (!onChange) return;
    if (typeof p !== "number") return;
    onChange(clamp(p, 1, totalPages));
  };

  return (
    <div className={`flex items-center justify-center gap-2 ${className}`}>
      <button
        type="button"
        onClick={() => goTo(currentPage - 1)}
        disabled={currentPage === 1}
        className="w-10 h-10 rounded-full border border-[#0054A6] text-[#0054A6] flex items-center justify-center
                   disabled:opacity-40 disabled:cursor-not-allowed"
        aria-label="صفحه قبل"
      >
        <IconChevron className="rotate-180" />
      </button>

      {pages.map((p, idx) => {
        if (p === "dots") {
          return (
            <div
              key={`dots-${idx}`}
              className="w-10 h-10 rounded-full border border-[#0054A6] text-[#0054A6] flex items-center justify-center"
              aria-hidden="true"
            >
              <IconDots />
            </div>
          );
        }

        const active = p === currentPage;

        return (
          <button
            key={p}
            type="button"
            onClick={() => goTo(p)}
            className={`w-10 h-10 rounded-full border border-[#0054A6] flex items-center justify-center text-[14px] font-medium
              ${
                active
                  ? "bg-[#0054A6] text-white"
                  : "text-[#0054A6] bg-transparent"
              }`}
            aria-current={active ? "page" : undefined}
          >
            {p}
          </button>
        );
      })}

      <button
        type="button"
        onClick={() => goTo(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="w-10 h-10 rounded-full border border-[#0054A6] text-[#0054A6] flex items-center justify-center
                   disabled:opacity-40 disabled:cursor-not-allowed"
        aria-label="صفحه بعد"
      >
        <IconChevron />
      </button>
    </div>
  );
};

export default Pagination;
