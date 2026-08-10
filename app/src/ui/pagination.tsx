"use client";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <div className="mt-12 flex items-center justify-center gap-2 sm:gap-3">
      <button
        onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
        disabled={currentPage === 1}
        className={`px-4 py-2 rounded-full border text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 ${
          currentPage === 1
            ? "border-slate-200 text-slate-400 cursor-not-allowed"
            : "border-[#d61b58] text-[#d61b58] hover:bg-[#fce7ef] cursor-pointer"
        }`}
      >
        Prev
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
        <button
          key={pageNum}
          onClick={() => onPageChange(pageNum)}
          className={`w-10 h-10 rounded-full border text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
            currentPage === pageNum
              ? "border-[#d61b58] bg-[#d61b58] text-white shadow-md shadow-[#d61b58]/20"
              : "border-[#f4d4e1] text-slate-600 hover:border-[#d61b58] hover:text-[#d61b58]"
          }`}
        >
          {pageNum}
        </button>
      ))}

      <button
        onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
        disabled={currentPage === totalPages}
        className={`px-4 py-2 rounded-full border text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 ${
          currentPage === totalPages
            ? "border-slate-200 text-slate-400 cursor-not-allowed"
            : "border-[#d61b58] text-[#d61b58] hover:bg-[#fce7ef] cursor-pointer"
        }`}
      >
        Next
      </button>
    </div>
  );
}