import React from "react";

interface Props {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

const Pagination: React.FC<Props> = ({ currentPage, totalPages, onPageChange }) => {
const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
    return (
        <div className="flex gap-2 items-center justify-center mt-6">
            <button
                onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
                className="px-3 py-1 border rounded"
            >Trước
            </button>
            {pages.map((p) => (
                <button
                    key={p}
                    onClick={() => onPageChange(p)}
                    className={`px-3 py-1 border rounded ${
                        p === currentPage ? "bg-blue-500 text-white" : ""
                    }`}
                >{p}
                </button>
            ))}
            <button
                onClick={() => currentPage < totalPages && onPageChange(currentPage + 1)}
                className="px-3 py-1 border rounded"
            >Sau
            </button>
        </div>
    );
};
export default Pagination;