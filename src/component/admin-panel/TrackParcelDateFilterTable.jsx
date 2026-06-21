import { useState } from "react";
import DataTable from "./common/DataTable";
import Pagination from "./common/Pagination";

const headers = ["Approved Date", "ID", "Customer Name", "COD", "charge", "Rider", "action"];



export default function TrackParcelDateFilterTable({ data, dateRange, onBackToSummary }) {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 15;

    // Calculate current page data
    const paginatedData = data.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const totalCOD = data.reduce((sum, item) => sum + parseInt(item.cod), 0);

    const renderRow = (row) => {
        const displayDate = new Date(row.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        const statusClass = row.status === 'Active' ? 'bg-[#E8F5E9] text-[#2E7D32]' : 'bg-[#FFF3E0] text-[#EF6C00]';
        return (
            <tr key={row.id} className="border-b border-[#F1F5F9]">
                <td className="px-6 py-6 text-[#64748B] font-medium text-sm">{displayDate}</td>
                <td className="px-6 py-6 text-[#64748B] font-medium text-sm">{row.code}</td>
                <td className="px-6 py-6 text-[#1E293B] font-bold text-sm">{row.name}</td>
                <td className="px-6 py-6 text-[#64748B] font-medium text-sm">{row.cod} TK</td>
                <td className="px-6 py-6">
                    <span className={`px-4 py-1.5 rounded-full text-xs font-bold ${statusClass}`}>{row.status}</span>
                </td>
                <td className="px-6 py-6 text-center">
                    <a href="#" className="text-[#003EB7] font-bold text-sm underline hover:text-[#002D87] transition-all">Track</a>
                </td>
            </tr>
        );
    };
    return (
        <div id="track-filtered-view">
            <div className="dashboard-header flex justify-between items-end mb-8">

                <div className="flex flex-col gap-2">
                    <div className="text-sm font-medium text-[#64748B]">
                        From: <span id="display-from-date" className="text-[#1E293B] font-bold">{dateRange?.from || 'N/A'}</span>
                    </div>
                    <div className="text-sm font-medium text-[#64748B]">
                        To: <span id="display-to-date" className="text-[#1E293B] font-bold">{dateRange?.to || 'N/A'}</span>
                    </div>
                </div>

                <button id="back-to-summary" onClick={onBackToSummary} className="bg-[#003EB7] text-white px-8 py-2.5 rounded-full font-semibold text-sm hover:bg-[#002D87] transition-all">
                    List By Date
                </button>
            </div>
            <div className="summary-table-container">
                <div className="flex items-center justify-between search-style">
                    <h4 className="text-[15px] font-bold text-[#64748B]">
                        Total Parcels : <span id="total-parcels-count" className="text-[#111827]">{data.length}</span>
                        {' '}Total COD Amount: <span id="total-cod-amount" className="text-[#111827] ml-2">{totalCOD} TK</span>
                    </h4>
                </div>
                <DataTable
                    headers={headers}
                    data={paginatedData}
                    renderRow={renderRow}
                />
                <Pagination
                    totalItems={data.length}
                    itemsPerPage={itemsPerPage}
                    currentPage={currentPage}
                    onPageChange={setCurrentPage}
                />
            </div>
        </div>
    );
}

