import React, { useState, useEffect } from 'react';

export default function Pagination({
    totalItems = 0,
    itemsPerPage = 10,
    currentPage = 1,
    onPageChange
}) {
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages && onPageChange) {
            onPageChange(page);
        }
    };

    const getPaginationPages = () => {
        const pages = [];

        if (isMobile) {
            pages.push({ type: 'page', value: currentPage });
            if (currentPage + 1 <= totalPages) {
                pages.push({ type: 'page', value: currentPage + 1 });
            }
        } else {
            // Desktop: current, next, ..., lastPage
            pages.push({ type: 'page', value: currentPage });

            if (currentPage + 1 <= totalPages && currentPage + 1 !== totalPages) {
                pages.push({ type: 'page', value: currentPage + 1 });
            }

            // Show ellipsis if there's a gap before the last page
            if (currentPage + 2 < totalPages) {
                pages.push({ type: 'dots' });
            }

            // Always show the last page (if not already shown)
            if (currentPage !== totalPages && currentPage + 1 !== totalPages) {
                pages.push({ type: 'page', value: totalPages });
            } else if (currentPage + 1 === totalPages) {
                // We're one before last, show last page directly (no ellipsis needed)
                pages.push({ type: 'page', value: totalPages });
            }
        }

        return pages;
    };

    // Calculate info values
    const start = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
    const end = Math.min(currentPage * itemsPerPage, totalItems);

    return (
        <div className="px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-[#F1F5F9] bg-white">
            <div className="text-sm text-[#64748B] text-center md:text-left">
                {totalItems === 0 ? (
                    'No entries found'
                ) : (
                    <>
                        Showing <span className="font-medium">{start}</span> to <span className="font-medium">{end}</span> of <span className="font-medium">{totalItems}</span> entries
                    </>
                )}
            </div>

            {totalPages > 1 && (
                <div className="flex flex-wrap justify-center gap-2">
                    <button
                        className={`pagination-btn ${currentPage === 1 ? 'disabled' : ''}`}
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                    >
                        <i className="fas fa-chevron-left"></i>
                    </button>

                    {getPaginationPages().map((p, index) => {
                        if (p.type === 'page') {
                            return (
                                <button
                                    key={index}
                                    className={`pagination-btn ${currentPage === p.value ? 'active' : ''}`}
                                    onClick={() => handlePageChange(p.value)}
                                >
                                    {p.value}
                                </button>
                            );
                        } else if (p.type === 'dots') {
                            return (
                                <span key={index} className="px-2 self-center text-gray-400">
                                    ...
                                </span>
                            );
                        }
                        return null;
                    })}

                    <button
                        className={`pagination-btn ${currentPage === totalPages ? 'disabled' : ''}`}
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                    >
                        <i className="fas fa-chevron-right"></i>
                    </button>
                </div>
            )}
        </div>
    );
}
