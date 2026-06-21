import React, { useState } from 'react';
import Pagination from './common/Pagination';
import DataTable from './common/DataTable';

const headers = ["SL", "Date", "ID", "Customer Name", "Payment", "Charge", "Status", "Details"];

export const ReturnRequestTableData = [
    { id: "1", sl: "01", date: "05-03-2026", trackId: "ID:LMLKQIWW", customerName: "Imran Hossain", payment: "COD", charge: "120 $", status: "Pending", statusClass: "badge-pending" },
    { id: "2", sl: "02", date: "05-01-2026", trackId: "ID:LMLKQIVW", customerName: "Karim Sheikh", payment: "Prepaid", charge: "90 $", status: "Delivered", statusClass: "badge-delivered" },
    { id: "3", sl: "03", date: "03-08-2026", trackId: "ID:SMLKQIWW", customerName: "Sadia Islam", payment: "COD", charge: "100 $", status: "Cancelled", statusClass: "badge-cancelled" },
    { id: "4", sl: "04", date: "02-03-2026", trackId: "ID:OPLKQIWW", customerName: "A. Karim", payment: "COD", charge: "80 $", status: "Delivered", statusClass: "badge-delivered" },
    { id: "5", sl: "05", date: "02-01-2026", trackId: "ID:EXLKQIWW", customerName: "Sohail Rana", payment: "COD", charge: "250 $", status: "Exceptional", statusClass: "badge-exceptional" },
    { id: "6", sl: "06", date: "05-04-2026", trackId: "ID:AMLKQIWW", customerName: "Tanvir Ahmed", payment: "COD", charge: "150 $", status: "Pending", statusClass: "badge-pending" },
    { id: "7", sl: "07", date: "05-02-2026", trackId: "ID:BMLKQIVW", customerName: "Fatima Begum", payment: "Prepaid", charge: "110 $", status: "Delivered", statusClass: "badge-delivered" },
    { id: "8", sl: "08", date: "03-09-2026", trackId: "ID:CMLKQIWW", customerName: "Rakib Hasan", payment: "COD", charge: "130 $", status: "Cancelled", statusClass: "badge-cancelled" },
    { id: "9", sl: "09", date: "02-04-2026", trackId: "ID:DPLKQIWW", customerName: "Mina Rahman", payment: "COD", charge: "95 $", status: "Delivered", statusClass: "badge-delivered" },
    { id: "10", sl: "10", date: "02-02-2026", trackId: "ID:FXLKQIWW", customerName: "Jashim Uddin", payment: "COD", charge: "210 $", status: "Exceptional", statusClass: "badge-exceptional" },
    { id: "11", sl: "11", date: "05-05-2026", trackId: "ID:GMLKQIWW", customerName: "Nusrat Jahan", payment: "COD", charge: "140 $", status: "Pending", statusClass: "badge-pending" },
    { id: "12", sl: "12", date: "05-06-2026", trackId: "ID:HMLKQIVW", customerName: "Aminul Islam", payment: "Prepaid", charge: "160 $", status: "Delivered", statusClass: "badge-delivered" },
    { id: "13", sl: "13", date: "03-10-2026", trackId: "ID:IMLKQIWW", customerName: "Rina Akter", payment: "COD", charge: "105 $", status: "Cancelled", statusClass: "badge-cancelled" },
    { id: "14", sl: "14", date: "02-05-2026", trackId: "ID:JPLKQIWW", customerName: "Kamrul Hasan", payment: "COD", charge: "85 $", status: "Delivered", statusClass: "badge-delivered" },
    { id: "15", sl: "15", date: "05-02-2026", trackId: "ID:KXLKQIWW", customerName: "Sumon Ali", payment: "COD", charge: "230 $", status: "Exceptional", statusClass: "badge-exceptional" },
    { id: "16", sl: "16", date: "05-02-2026", trackId: "ID:KXLKQIWW", customerName: "Sumon Ali", payment: "COD", charge: "230 $", status: "Exceptional", statusClass: "badge-exceptional" },
    { id: "17", sl: "17", date: "05-02-2026", trackId: "ID:KXLKQIWW", customerName: "Sumon Ali", payment: "COD", charge: "230 $", status: "Exceptional", statusClass: "badge-exceptional" },
    { id: "18", sl: "18", date: "05-02-2026", trackId: "ID:KXLKQIWW", customerName: "Sumon Ali", payment: "COD", charge: "230 $", status: "Exceptional", statusClass: "badge-exceptional" },
];

export default function ReturnRequestTable({ activeTab }) {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 15;

    // Filter data based on active tab
    const filteredData = activeTab === 'all'
        ? ReturnRequestTableData
        : ReturnRequestTableData.filter(item => item.status.toLowerCase() === activeTab);

    // Calculate current page data
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

    const renderRow = (row) => (
        <tr key={row.id}>
            <td className="text-gray-medium">{row.sl}</td>
            <td className="text-gray-medium">{row.date}</td>
            <td className="text-gray-medium font-bold">{row.trackId}</td>
            <td className="text-dark-contrast">{row.customerName}</td>
            <td className="text-gray-medium">{row.payment}</td>
            <td className="text-dark-contrast">{row.charge}</td>
            <td>
                <span className={`badge ${row.statusClass}`}>{row.status}</span>
            </td>
            <td>
                <a href="#" className="details-link">View details</a>
            </td>
        </tr>
    );

    return (
        <div className="summary-table-container">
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
    );
}