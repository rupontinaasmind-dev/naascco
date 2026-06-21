import { useState } from "react";
import ViewParcelDetailsTable from "./ViewParcelDetailsTable";
import ViewPaymentDetailsTable from "./ViewPaymentDetailsTable";

const paymentSummaryData = [
    { label: "Amount Delivery", value: "90$" },
    { label: "Payable Delivery Charge", value: "-0$" },
    { label: "Sub-Total", value: "200$" },
    { label: "COD Charge", value: "0$" },
];

// All dummy data in one variable
const dummyData = {
    payments: [
        { id: 1, date: "2026-06-01", invoice: "INV-1001", collectedAmount: "150$", deliveryBill: "20$", statusClass: "status-paid", subTotal: "130$", codCharge: "5$", receivableAmount: "125$", status: "Paid" },
        { id: 2, date: "2026-06-02", invoice: "INV-1002", collectedAmount: "200$", deliveryBill: "30$", statusClass: "status-pending", subTotal: "170$", codCharge: "10$", receivableAmount: "160$", status: "Pending" },
        { id: 3, date: "2026-06-03", invoice: "INV-1003", collectedAmount: "320$", deliveryBill: "25$", statusClass: "status-paid", subTotal: "295$", codCharge: "8$", receivableAmount: "287$", status: "Paid" },
        { id: 4, date: "2026-06-04", invoice: "INV-1004", collectedAmount: "90$", deliveryBill: "15$", statusClass: "status-failed", subTotal: "75$", codCharge: "3$", receivableAmount: "72$", status: "Failed" },
        { id: 5, date: "2026-06-05", invoice: "INV-1005", collectedAmount: "450$", deliveryBill: "40$", statusClass: "status-paid", subTotal: "410$", codCharge: "12$", receivableAmount: "398$", status: "Paid" },
        { id: 6, date: "2026-06-06", invoice: "INV-1006", collectedAmount: "180$", deliveryBill: "22$", statusClass: "status-pending", subTotal: "158$", codCharge: "6$", receivableAmount: "152$", status: "Pending" },
        { id: 7, date: "2026-06-07", invoice: "INV-1007", collectedAmount: "275$", deliveryBill: "35$", statusClass: "status-paid", subTotal: "240$", codCharge: "9$", receivableAmount: "231$", status: "Paid" },
        { id: 8, date: "2026-06-08", invoice: "INV-1008", collectedAmount: "110$", deliveryBill: "18$", statusClass: "status-pending", subTotal: "92$", codCharge: "4$", receivableAmount: "88$", status: "Pending" },
    ],
    parcels: [
        { id: 1, creationDate: "2026-06-01", parcelId: "PRC-2001", invoice: "INV-1001", customerName: "John Doe", codAmount: "150$", charge: "20$", lot: "LOT-A1", status: "Delivered", statusClass: "status-delivered", notes: "Left at door" },
        { id: 2, creationDate: "2026-06-02", parcelId: "PRC-2002", invoice: "INV-1002", customerName: "Jane Smith", codAmount: "200$", charge: "30$", lot: "LOT-A2", status: "In Transit", statusClass: "status-in-transit", notes: "Fragile item" },
        { id: 3, creationDate: "2026-06-03", parcelId: "PRC-2003", invoice: "INV-1003", customerName: "Bob Wilson", codAmount: "320$", charge: "25$", lot: "LOT-B1", status: "Delivered", statusClass: "status-delivered", notes: "" },
        { id: 4, creationDate: "2026-06-04", parcelId: "PRC-2004", invoice: "INV-1004", customerName: "Alice Brown", codAmount: "90$", charge: "15$", lot: "LOT-B2", status: "Returned", statusClass: "status-returned", notes: "Wrong address" },
        { id: 5, creationDate: "2026-06-05", parcelId: "PRC-2005", invoice: "INV-1005", customerName: "Charlie Davis", codAmount: "450$", charge: "40$", lot: "LOT-C1", status: "Delivered", statusClass: "status-delivered", notes: "Signature required" },
        { id: 6, creationDate: "2026-06-06", parcelId: "PRC-2006", invoice: "INV-1006", customerName: "Diana Evans", codAmount: "180$", charge: "22$", lot: "LOT-C2", status: "Pending", statusClass: "status-pending", notes: "Call before delivery" },
        { id: 7, creationDate: "2026-06-07", parcelId: "PRC-2007", invoice: "INV-1007", customerName: "Frank Garcia", codAmount: "275$", charge: "35$", lot: "LOT-D1", status: "Delivered", statusClass: "status-delivered", notes: "" },
        { id: 8, creationDate: "2026-06-08", parcelId: "PRC-2008", invoice: "INV-1008", customerName: "Grace Harris", codAmount: "110$", charge: "18$", lot: "LOT-D2", status: "In Transit", statusClass: "status-in-transit", notes: "Handle with care" },
        { id: 9, creationDate: "2026-06-09", parcelId: "PRC-2009", invoice: "INV-1009", customerName: "Henry Irving", codAmount: "340$", charge: "28$", lot: "LOT-E1", status: "Delivered", statusClass: "status-delivered", notes: "" },
        { id: 10, creationDate: "2026-06-10", parcelId: "PRC-2010", invoice: "INV-1010", customerName: "Ivy Johnson", codAmount: "95$", charge: "12$", lot: "LOT-E2", status: "Pending", statusClass: "status-pending", notes: "Weekend delivery" },
    ],
};

export const PaymentDetailsSummary = () => {
    // "summary" | "payments" | "parcels"
    const [activeView, setActiveView] = useState("summary");

    const handleBackToSummary = () => setActiveView("summary");

    // Show ViewPaymentDetailsTable
    if (activeView === "payments") {
        return <ViewPaymentDetailsTable data={dummyData.payments} onBack={handleBackToSummary} />;
    }

    // Show ViewParcelDetailsTable
    if (activeView === "parcels") {
        return <ViewParcelDetailsTable data={dummyData.parcels} onBack={handleBackToSummary} />;
    }

    // Default: show summary view
    return (
        <>
            {/* payment-details */}
            <div className="dashboard-header flex justify-between items-center mb-10 flex-wrap gap-6">
                <h2 className="text-2xl font-bold text-[#1E293B]">Payment</h2>
                <div className="flex flex-wrap gap-3">
                    <button className="px-6 py-2.5 rounded-full border border-[#003EB7] text-[#003EB7] font-bold text-sm hover:bg-[#EEF2FF] transition-all">Add
                        Funds</button>
                    <button className="px-6 py-2.5 rounded-full bg-[#003EB7] text-white font-bold text-sm hover:bg-[#002D87] transition-all">Setup
                        Payout Amount</button>
                </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Your Balance Card */}
                <div className="bg-white rounded-[24px] shadow-sm overflow-hidden flex flex-col border border-[#F1F5F9]">
                    <div className="py-5 text-center border-b-2 border-[var(--dashboard-bg)]">
                        <span className="text-[#64748B] font-semibold text-lg">Your Balance</span>
                    </div>
                    <div className="flex-1 flex flex-col items-center justify-center p-8 md:p-12">
                        <h3 className="text-[56px] font-bold text-[#1E293B] mb-12">290$</h3>
                        <div className="flex flex-col sm:flex-row gap-3 w-full justify-center">
                            <button
                                id="view-payments-btn"
                                onClick={() => setActiveView("payments")}
                                className="px-8 py-3.5 rounded-full border border-[#003EB7] text-[#003EB7] font-bold text-sm hover:bg-[#EEF2FF] transition-all whitespace-nowrap"
                            >View Payments</button>
                            <button
                                id="view-parcel-details-btn"
                                onClick={() => setActiveView("parcels")}
                                className="px-8 py-3.5 rounded-full bg-[#003EB7] text-white font-bold text-sm hover:bg-[#002D87] transition-all whitespace-nowrap"
                            >View Parcel Details</button>
                        </div>
                    </div>
                </div>
                {/* Payment Summary Card */}
                <div className="bg-white rounded-[24px] shadow-sm p-8 md:p-10 border border-[#F1F5F9]">
                    <div className="space-y-6">
                        {paymentSummaryData.map((item, index) => (
                            <div key={index} className="flex justify-between items-center">
                                <span className="text-[#64748B] font-semibold">{item.label}</span>
                                <span className="text-[#1E293B] font-bold">{item.value}</span>
                            </div>
                        ))}
                        <div className="pt-6 mt-6 border-t-2 border-[var(--dashboard-bg)] flex justify-between items-center">
                            <span className="text-[#1E293B] font-extrabold text-xl">Available Balance</span>
                            <span className="text-[#1E293B] font-extrabold text-xl">290$</span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}