import { useState } from "react";
import DataTable from "./common/DataTable";
import Pagination from "./common/Pagination";

const headers = ["Date & Time", "Pick address", "Pick Up status", "Pickup Rider"];

const loginHistoryData = [
    { id: "1", sl: "01", date: "05-03-2026", pickupAddress: "Dhaka", pickupStatus: "Pending", pickupRider: "Tanvir Ahmed", statusClass: "badge-pending" },
    { id: "2", sl: "02", date: "05-01-2026", pickupAddress: "Sylhet", pickupStatus: "Delivered", pickupRider: "Fatima Begum", statusClass: "badge-delivered" },
    { id: "3", sl: "03", date: "03-08-2026", pickupAddress: "Chittagong", pickupStatus: "Cancelled", pickupRider: "Rakib Hasan", statusClass: "badge-cancelled" },
    { id: "4", sl: "04", date: "02-03-2026", pickupAddress: "Rajshahi", pickupStatus: "Delivered", pickupRider: "Mina Rahman", statusClass: "badge-delivered" },
    { id: "5", sl: "05", date: "02-01-2026", pickupAddress: "Barisal", pickupStatus: "Exceptional", pickupRider: "Jashim Uddin", statusClass: "badge-exceptional" },
    { id: "6", sl: "06", date: "05-04-2026", pickupAddress: "Khulna", pickupStatus: "Pending", pickupRider: "Nusrat Jahan", statusClass: "badge-pending" },
    { id: "7", sl: "07", date: "05-02-2026", pickupAddress: "Dhaka", pickupStatus: "Delivered", pickupRider: "Aminul Islam", statusClass: "badge-delivered" },
    { id: "8", sl: "08", date: "03-09-2026", pickupAddress: "Sylhet", pickupStatus: "Cancelled", pickupRider: "Rina Akter", statusClass: "badge-cancelled" },
    { id: "9", sl: "09", date: "02-04-2026", pickupAddress: "Chittagong", pickupStatus: "Delivered", pickupRider: "Kamrul Hasan", statusClass: "badge-delivered" },
    { id: "10", sl: "10", date: "02-02-2026", pickupAddress: "Rajshahi", pickupStatus: "Exceptional", pickupRider: "Sumon Ali", statusClass: "badge-exceptional" },
    { id: "11", sl: "11", date: "05-05-2026", pickupAddress: "Barisal", pickupStatus: "Pending", pickupRider: "Nusrat Jahan", statusClass: "badge-pending" },
    { id: "12", sl: "12", date: "05-06-2026", pickupAddress: "Khulna", pickupStatus: "Delivered", pickupRider: "Aminul Islam", statusClass: "badge-delivered" },
    { id: "13", sl: "13", date: "03-10-2026", pickupAddress: "Dhaka", pickupStatus: "Cancelled", pickupRider: "Rina Akter", statusClass: "badge-cancelled" },
    { id: "14", sl: "14", date: "02-05-2026", pickupAddress: "Sylhet", pickupStatus: "Delivered", pickupRider: "Kamrul Hasan", statusClass: "badge-delivered" },
    { id: "15", sl: "15", date: "05-02-2026", pickupAddress: "Chittagong", pickupStatus: "Exceptional", pickupRider: "Sumon Ali", statusClass: "badge-exceptional" },
];



export default function LoginHistoryTable() {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 15;

    // Calculate current page data
    const paginatedData = loginHistoryData.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );
    const renderRow = (row) => (
        <tr key={row.id}>
            <td className="text-gray-medium">{row.sl}</td>
            <td className="text-gray-medium">{row.date}</td>
            <td className="text-gray-medium font-bold">{row.pickupAddress}</td>
            <td><span className={`badge ${row.statusClass}`}>{row.pickupStatus}</span></td>
            <td className="text-gray-medium">{row.pickupRider}</td>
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