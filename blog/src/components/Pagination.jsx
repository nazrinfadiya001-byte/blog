function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center items-center gap-3 mt-12 flex-wrap">

      {/* Previous Button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-5 py-2 rounded-lg bg-[#182218] text-[#39FF14] border border-[#39FF14]/30 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#39FF14] hover:text-black transition"
      >
        Previous
      </button>

      {/* Page Numbers */}
      {Array.from({ length: totalPages }, (_, index) => (
        <button
          key={index}
          onClick={() => onPageChange(index + 1)}
          className={`w-10 h-10 rounded-lg font-bold transition ${
            currentPage === index + 1
              ? "bg-[#39FF14] text-black"
              : "bg-[#182218] text-white border border-[#39FF14]/30 hover:bg-[#39FF14] hover:text-black"
          }`}
        >
          {index + 1}
        </button>
      ))}

      {/* Next Button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-5 py-2 rounded-lg bg-[#182218] text-[#39FF14] border border-[#39FF14]/30 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#39FF14] hover:text-black transition"
      >
        Next
      </button>

    </div>
  );
}

export default Pagination;