import React from 'react';

export default function DataTable({ headers, data, renderRow, tableClassName = "consignments-table" }) {
    return (
        <div className="summary-table-inner overflow-x-auto">
            <table className={tableClassName}>
                <thead>
                    <tr>
                        {headers.map((header, index) => (
                            <th key={index}>{header}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data && data.length > 0 ? (
                        data.map((row, index) => renderRow(row, index))
                    ) : (
                        <tr>
                            <td colSpan={headers.length} className="text-center py-4 text-gray-medium">
                                No data available
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
