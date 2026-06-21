import React, { useState } from 'react';
import DataTable from "./common/DataTable";
import Pagination from "./common/Pagination";
import { Link } from 'react-router-dom';

export default function ListByDate({ consignmentsData, onBack }) {
    const headers = ["Date", "Total", "Action"];
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 15;

    // Group consignments by date and count totals
    const dateCountMap = {};
    consignmentsData.forEach((item) => {
        if (dateCountMap[item.date]) {
            dateCountMap[item.date] += 1;
        } else {
            dateCountMap[item.date] = 1;
        }
    });

    // Convert the map to a sorted array (newest dates first)
    const dateGroupedData = Object.entries(dateCountMap)
        .map(([date, total], index) => ({
            id: String(index + 1),
            date,
            total,
        }))
        .sort((a, b) => {
            // Parse DD-MM-YYYY for sorting
            const [dA, mA, yA] = a.date.split('-').map(Number);
            const [dB, mB, yB] = b.date.split('-').map(Number);
            return new Date(yB, mB - 1, dB) - new Date(yA, mA - 1, dA);
        })
        .map((item, index) => ({
            ...item,
            id: String(index + 1),
            sl: String(index + 1).padStart(2, '0'),
        }));

    // Calculate current page data
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedData = dateGroupedData.slice(startIndex, startIndex + itemsPerPage);

    const renderRow = (row) => (
        <tr key={row.id}>
            <td className="text-gray-medium">{row.date}</td>
            <td className="text-gray-medium font-bold">{row.total}</td>
            <td>
                <Link to={``} className="details-link">View details</Link>
            </td>
        </tr>
    );

    return (
        <>
            <div className="dashboard-header mb-4">
                <div className="header-left-content">
                    <h1 className="text-[28px] font-bold text-[#111827] tracking-tight">List By Date</h1>
                </div>
                <div className="header-actions">
                    <button
                        className="bg-[#003EB7] text-white rounded-full px-6 py-2.5 text-sm font-semibold hover:bg-[#002D87] transition-all shadow-sm cursor-pointer"
                        onClick={onBack}
                    >
                        All Consignments
                    </button>
                </div>
            </div>
            <div className="summary-table-container">
                <DataTable
                    headers={headers}
                    data={paginatedData}
                    renderRow={renderRow}
                />
                <Pagination
                    totalItems={dateGroupedData.length}
                    itemsPerPage={itemsPerPage}
                    currentPage={currentPage}
                    onPageChange={setCurrentPage}
                />
            </div>
        </>
    );
}