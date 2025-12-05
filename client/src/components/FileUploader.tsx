import React, { useState } from "react";
import { uploadFile } from "../api";

export default function FileUploader() {
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;

        const text = await file.text();
        setLoading(true);

        try {
            const res = await uploadFile(text);
            setMessage("✔ Uploaded! Inserted: " + res.data.inserted);
        } catch (err: any) {
            setMessage("Error: " + err?.response?.data?.error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="p-6 bg-white shadow rounded-xl">
            <h2 className="text-xl font-semibold mb-4">Upload Payments File</h2>

            <label className="block p-6 border-2 border-dashed rounded-xl bg-gray-50 hover:bg-gray-100 cursor-pointer text-center">
        <span className="text-gray-600">
          {loading ? "Uploading..." : "Click to upload .txt file"}
        </span>
                <input
                    type="file"
                    accept=".txt"
                    onChange={handleUpload}
                    className="hidden"
                />
            </label>

            {message && <p className="mt-4 text-gray-700">{message}</p>}
        </div>
    );
}
