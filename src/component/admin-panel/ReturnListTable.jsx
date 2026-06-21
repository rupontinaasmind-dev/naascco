import { useState } from "react";
import DataTable from "./common/DataTable";
import Pagination from "./common/Pagination";

const headers = ["Date", "ID", "Total Returned Parcel", "Rider", "Note", "Status", "Action"];

const returnListData = [
    { id: "1", date: "05-03-2026", parcelID: "#SF-8892", totalReturnedParcel: "2500", rider: "Tanvir Ahmed", note: "Customer unavailable", status: "Pending", statusClass: "badge-pending" },
    { id: "2", date: "05-03-2026", parcelID: "#SF-8892", totalReturnedParcel: "2500", rider: "Tanvir Ahmed", note: "Customer unavailable", status: "Pending", statusClass: "badge-pending" },
    { id: "3", date: "05-03-2026", parcelID: "#SF-8892", totalReturnedParcel: "2500", rider: "Tanvir Ahmed", note: "Customer unavailable", status: "Pending", statusClass: "badge-pending" },
    { id: "4", date: "05-03-2026", parcelID: "#SF-8892", totalReturnedParcel: "2500", rider: "Tanvir Ahmed", note: "Customer unavailable", status: "Pending", statusClass: "badge-pending" },
    { id: "5", date: "05-03-2026", parcelID: "#SF-8892", totalReturnedParcel: "2500", rider: "Tanvir Ahmed", note: "Customer unavailable", status: "Pending", statusClass: "badge-pending" },
    { id: "6", date: "05-03-2026", parcelID: "#SF-8892", totalReturnedParcel: "2500", rider: "Tanvir Ahmed", note: "Customer unavailable", status: "Pending", statusClass: "badge-pending" },
    { id: "7", date: "05-03-2026", parcelID: "#SF-8892", totalReturnedParcel: "2500", rider: "Tanvir Ahmed", note: "Customer unavailable", status: "Pending", statusClass: "badge-pending" },
    { id: "8", date: "05-03-2026", parcelID: "#SF-8892", totalReturnedParcel: "2500", rider: "Tanvir Ahmed", note: "Customer unavailable", status: "Pending", statusClass: "badge-pending" },
    { id: "9", date: "05-03-2026", parcelID: "#SF-8892", totalReturnedParcel: "2500", rider: "Tanvir Ahmed", note: "Customer unavailable", status: "Pending", statusClass: "badge-pending" },
    { id: "10", date: "05-03-2026", parcelID: "#SF-8892", totalReturnedParcel: "2500", rider: "Tanvir Ahmed", note: "Customer unavailable", status: "Pending", statusClass: "badge-pending" },
    { id: "11", date: "05-03-2026", parcelID: "#SF-8892", totalReturnedParcel: "2500", rider: "Tanvir Ahmed", note: "Customer unavailable", status: "Pending", statusClass: "badge-pending" },
    { id: "12", date: "05-03-2026", parcelID: "#SF-8892", totalReturnedParcel: "2500", rider: "Tanvir Ahmed", note: "Customer unavailable", status: "Pending", statusClass: "badge-pending" },
    { id: "13", date: "05-03-2026", parcelID: "#SF-8892", totalReturnedParcel: "2500", rider: "Tanvir Ahmed", note: "Customer unavailable", status: "Pending", statusClass: "badge-pending" },
    { id: "14", date: "05-03-2026", parcelID: "#SF-8892", totalReturnedParcel: "2500", rider: "Tanvir Ahmed", note: "Customer unavailable", status: "Pending", statusClass: "badge-pending" },
    { id: "15", date: "05-03-2026", parcelID: "#SF-8892", totalReturnedParcel: "2500", rider: "Tanvir Ahmed", note: "Customer unavailable", status: "Pending", statusClass: "badge-pending" },
]



export default function ReturnListTable() {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 15;

    // Calculate current page data
    const paginatedData = returnListData.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );
    const renderRow = (row) => (
        <tr key={row.id}>
            <td className="text-gray-medium">{row.date}</td>
            <td className="text-gray-medium">{row.parcelID}</td>
            <td className="text-gray-medium">{row.totalReturnedParcel}</td>
            <td className="text-gray-medium">{row.rider}</td>
            <td className="text-gray-medium">{row.note}</td>
            <td><span className={`badge ${row.statusClass}`}>{row.status}</span></td>
            <td className="px-6 py-6 text-center">
                <a href="#" className="text-[#003EB7] font-bold text-sm underline hover:text-[#002D87] transition-all">Track</a>
            </td>
        </tr>
    );
    return (
        <>
            <div className="summary-table-container">
                <div className="flex items-center justify-between search-style">
                    <h3 className="text-[24px] font-bold text-[#111827]">Login History</h3>
                </div>
                <DataTable
                    headers={headers}
                    data={paginatedData}
                    renderRow={renderRow}
                />
                <Pagination
                    totalItems={30}
                    itemsPerPage={itemsPerPage}
                    currentPage={currentPage}
                    onPageChange={setCurrentPage}
                />
            </div>
        </>
    );
}