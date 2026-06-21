import { useState } from "react";
import DataTable from "../admin-panel/common/DataTable";
import Pagination from "../admin-panel/common/Pagination";


const headers = ["Zone", "Standard", "Express", "Same Day"];

const deliveryTimeChargesData = [
    { zone: "Inside Dhaka", standard: "$ 60. 1-2 days", express: "$ 90. 6-8 hrs", sameDay: "$ 120. 4-6 hrs" },
    { zone: "Inside Dhaka", standard: "$ 60. 1-2 days", express: "$ 90. 6-8 hrs", sameDay: "-" },
    { zone: "Inside Dhaka", standard: "$ 60. 1-2 days", express: "$ 90. 6-8 hrs", sameDay: "-" },
    { zone: "Inside Dhaka", standard: "$ 60. 1-2 days", express: "$ 90. 6-8 hrs", sameDay: "-" },
    { zone: "Inside Dhaka", standard: "$ 60. 1-2 days", express: "$ 90. 6-8 hrs", sameDay: "-" },

]



export default function DeliveryTimeChargesTable() {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 15;

    // Calculate current page data
    const paginatedData = deliveryTimeChargesData.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );
    const renderRow = (row) => (
        <tr key={row.id}>
            <td className="text-gray-medium">{row.zone}</td>
            <td className="text-gray-medium">{row.standard}</td>
            <td className="text-gray-medium">{row.express}</td>
            <td className="text-gray-medium">{row.sameDay}</td>
        </tr>
    );
    return (
        <>
            <div className="main-container ">

                <div className="summary-table-container">
                    <div className="flex items-center justify-between search-style">
                        <h3 className="text-[24px] font-bold text-[#111827]">Delivery time & charges by zone</h3>
                    </div>
                    <DataTable
                        headers={headers}
                        data={paginatedData}
                        renderRow={renderRow}
                    />

                    <p className="text-[14px] text-[#6B7280] my-[24px]">
                        COD charge: of COD amount (minimum tl0) • Return charge: of outbound delivery charge
                    </p>

                    <Pagination
                        totalItems={30}
                        itemsPerPage={itemsPerPage}
                        currentPage={currentPage}
                        onPageChange={setCurrentPage}
                    />
                </div>
            </div>
        </>
    );
}