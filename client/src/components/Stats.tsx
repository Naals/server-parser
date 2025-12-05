import { useState } from "react";
import { getStats } from "../api";

export default function Stats() {
    const [stats, setStats] = useState<any>(null);

    async function load() {
        const res = await getStats();
        setStats(res.data.stats);
    }

    return (
        <div className="p-6 bg-white shadow rounded-xl">
            <h2 className="text-xl font-semibold mb-4">Statistics</h2>

            <button
                onClick={load}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
                Load Stats
            </button>

            {stats && (
                <pre className="mt-4 bg-gray-900 text-green-300 p-4 rounded-lg overflow-x-auto">
          {JSON.stringify(stats, null, 2)}
        </pre>
            )}
        </div>
    );
}
