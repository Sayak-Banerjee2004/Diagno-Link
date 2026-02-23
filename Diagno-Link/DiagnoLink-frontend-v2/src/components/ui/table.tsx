import React from "react";

interface TableProps {
    headers: string[];
    data: (string | number)[][];
}

const Table: React.FC<TableProps> = ({ headers, data }) => {
    return (
        <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300">
                <thead>
                    <tr className="bg-gray-200">
                        {headers.map((header, index) => (
                            <th key={index} className="py-2 px-4 border-b border-gray-300 text-left">
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, rowIndex) => (
                        <tr key={rowIndex} className="border-b border-gray-300">
                            {row.map((cell, cellIndex) => (
                                <td key={cellIndex} className="py-2 px-4">
                                    {cell}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Table;
