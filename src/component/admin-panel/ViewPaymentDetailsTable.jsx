import { useState } from "react";
import DataTable from "./common/DataTable";
import Pagination from "./common/Pagination";

const headers = ["Date", "Invoice", "Collected Amount", "Delivery Bill", "Sub-Total", "COD Charge", "Receivable Amount", "Status", "Action"];


export default function ViewPaymentDetailsTable({ data = [], onBack }) {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 15;

    // Calculate current page data
    const paginatedData = data.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );
    const renderRow = (row) => (
        <tr key={row.id}>
            <td className="text-gray-medium">{row.date}</td>
            <td className="text-gray-medium">{row.invoice}</td>
            <td className="text-gray-medium font-bold">{row.collectedAmount}</td>
            <td className="text-gray-medium">{row.deliveryBill}</td>
            <td className="text-gray-medium">{row.subTotal}</td>
            <td className="text-gray-medium">{row.codCharge}</td>
            <td className="text-gray-medium">{row.receivableAmount}</td>
            <td><span className={`badge ${row.statusClass}`}>{row.status}</span></td>
            <td className="px-6 py-6 text-center">
                <a href="#" className="text-[#003EB7] font-bold text-sm underline hover:text-[#002D87] transition-all">Track</a>
            </td>
        </tr>
    );
    return (
        <>
            <div className="dashboard-header flex justify-between items-center mb-10 flex-wrap gap-6">
                <h2 className="text-2xl font-bold text-[#1E293B]">Payment</h2>
                <div className="flex flex-wrap gap-3">
                    {onBack && (
                        <button
                            onClick={onBack}
                            className="px-6 py-3 rounded-full border border-[#003EB7] text-[#003EB7] font-bold text-sm hover:bg-[#EEF2FF] transition-all"
                        >
                            ← Back
                        </button>
                    )}
                    <button className="px-6 py-3 rounded-full bg-[#003EB7] text-white font-bold text-sm hover:bg-[#002D87] transition-all">
                        Add Payment Method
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
                    totalItems={data.length}
                    itemsPerPage={itemsPerPage}
                    currentPage={currentPage}
                    onPageChange={setCurrentPage}
                />
            </div>
        </>
    );
}