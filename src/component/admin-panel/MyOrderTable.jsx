import { useState } from "react";
import DataTable from "./common/DataTable";
import Pagination from "./common/Pagination";
import MyOrderTrack from "../../pages/admin-panel/MyOrderTrack";

const headers = ["SL", "Date & Time", "Tracking Code", "Customer Name", "Address", "Cod", "Merchant", "Status", "Track"];
const myOrderData = [
    { id: 1, sl: "01", dateTime: "2026-06-01", trackingCode: "PRC-2001", customerName: "John Doe", address: "Dhaka, Bangladesh", cod: "150$", merchant: "ShopEase", status: "Delivered", statusClass: "status-delivered", },
    { id: 2, sl: "02", dateTime: "2026-06-02", trackingCode: "PRC-2002", customerName: "Jane Smith", address: "Chittagong, Bangladesh", cod: "200$", merchant: "FashionHub", status: "In Transit", statusClass: "status-in-transit", },
    { id: 3, sl: "03", dateTime: "2026-06-03", trackingCode: "PRC-2003", customerName: "Bob Wilson", address: "Sylhet, Bangladesh", cod: "320$", merchant: "StyleStore", status: "Delivered", statusClass: "status-delivered", },
    { id: 4, sl: "04", dateTime: "2026-06-04", trackingCode: "PRC-2004", customerName: "Alice Brown", address: "Rajshahi, Bangladesh", cod: "90$", merchant: "GadgetZone", status: "Returned", statusClass: "status-returned", },
    { id: 5, sl: "05", dateTime: "2026-06-05", trackingCode: "PRC-2005", customerName: "Charlie Davis", address: "Khulna, Bangladesh", cod: "450$", merchant: "OnlineMart", status: "Delivered", statusClass: "status-delivered", },
    { id: 6, sl: "06", dateTime: "2026-06-06", trackingCode: "PRC-2006", customerName: "Diana Evans", address: "Barisal, Bangladesh", cod: "180$", merchant: "KidsWorld", status: "Pending", statusClass: "status-pending", },
    { id: 7, sl: "07", dateTime: "2026-06-07", trackingCode: "PRC-2007", customerName: "Frank Garcia", address: "Comilla, Bangladesh", cod: "275$", merchant: "FashionHub", status: "Delivered", statusClass: "status-delivered", },
    { id: 8, sl: "08", dateTime: "2026-06-08", trackingCode: "PRC-2008", customerName: "Grace Harris", address: "Mymensingh, Bangladesh", cod: "110$", merchant: "StyleStore", status: "In Transit", statusClass: "status-in-transit", },
    { id: 9, sl: "09", dateTime: "2026-06-09", trackingCode: "PRC-2009", customerName: "Henry Irving", address: "Bogra, Bangladesh", cod: "340$", merchant: "GadgetZone", status: "Delivered", statusClass: "status-delivered", },
    { id: 10, sl: "10", dateTime: "2026-06-10", trackingCode: "PRC-2010", customerName: "Ivy Johnson", address: "Feni, Bangladesh", cod: "95$", merchant: "OnlineMart", status: "Pending", statusClass: "status-pending", },
];


export default function MyOrderTable({ data = [], onBack }) {
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const itemsPerPage = 15;

    // Calculate current page data
    const paginatedData = myOrderData.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );
    const renderRow = (row) => (
        <tr key={row.id}>
            <td className="text-gray-medium">{row.sl}</td>
            <td className="text-gray-medium">{row.dateTime}</td>
            <td className="text-gray-medium">{row.trackingCode}</td>
            <td className="text-gray-medium font-bold">{row.customerName}</td>
            <td className="text-gray-medium">{row.address}</td>
            <td className="text-gray-medium">{row.cod}</td>
            <td className="text-gray-medium">{row.merchant}</td>
            <td><span className={`badge ${row.statusClass}`}>{row.status}</span></td>
            <td className="px-6 py-6 text-center">
                <button 
                    onClick={(e) => { e.preventDefault(); setSelectedOrder(row); }}
                    className="text-[#003EB7] font-bold text-sm underline hover:text-[#002D87] transition-all bg-transparent border-none cursor-pointer"
                >
                    Track
                </button>
            </td>
        </tr>
    );

    if (selectedOrder) {
        return <MyOrderTrack order={selectedOrder} onBack={() => setSelectedOrder(null)} />;
    }

    return (
        <>
            <div className="dashboard-header flex justify-between items-center mb-10 flex-wrap gap-6">
                <h2 className="text-2xl font-bold text-[#1E293B]">My Incoming Consignments</h2>
                <div className="flex flex-wrap gap-3">
                    {onBack && (
                        <button
                            onClick={onBack}
                            className="px-6 py-3 rounded-full border border-[#003EB7] text-[#003EB7] font-bold text-sm hover:bg-[#EEF2FF] transition-all"
                        >
                            ← Back
                        </button>
                    )}
                    <p className="text-[14px] text-[#94A3B8]">Registered number: 01531419326</p>
                </div>
            </div>
            <div className="summary-table-container">
                <DataTable
                    headers={headers}
                    data={paginatedData}
                    renderRow={renderRow}
                />
                <Pagination
                    totalItems={myOrderData.length}
                    itemsPerPage={itemsPerPage}
                    currentPage={currentPage}
                    onPageChange={setCurrentPage}
                />
            </div>
        </>
    );
}