import { useState } from "react";
import { getRecent } from "../api";

export default function Recent() {
    const [rows, setRows] = useState<any[]>([]);

    async function load() {
        const res = await getRecent();
        setRows(res.data.rows);
    }

    return (
        <div className="p-6 bg-white shadow rounded-xl">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Recent Transactions</h2>
                <button
                    onClick={load}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                    Load
                </button>
            </div>

            {rows.length > 0 && (
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead>
                        <tr className="bg-gray-200">
                            <th className="p-2 border">ID</th>
                            <th className="p-2 border">TID</th>
                            <th className="p-2 border">TS</th>
                            <th className="p-2 border">Amount</th>
                            <th className="p-2 border">Currency</th>
                            <th className="p-2 border">Status</th>
                            <th className="p-2 border">Error</th>
                        </tr>
                        </thead>

                        <tbody>
                        {rows.map((r) => (
                            <tr key={r.id} className="hover:bg-gray-50">
                                <td className="p-2 border">{r.id}</td>
                                <td className="p-2 border">{r.terminalId}</td>
                                <td className="p-2 border">{r.timestamp}</td>
                                <td className="p-2 border">{r.amount}</td>
                                <td className="p-2 border">{r.currency}</td>
                                <td className="p-2 border">{r.status}</td>
                                <td className="p-2 border">{r.errorCode}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
