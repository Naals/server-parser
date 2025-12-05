import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000",
    headers: {
        "request-id": "frontend-" + Math.random().toString(36).substring(2, 10)
    }
});

export const uploadFile = (text: string) =>
    api.post("/ingest", text, {
        headers: { "Content-Type": "text/plain" }
    });

export const getStats = () => api.get("/stats");

export const getRecent = () => api.get("/recent");
