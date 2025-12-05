import express from 'express';
import bodyParser from 'body-parser';
import fs from 'node:fs';
import path from 'node:path';
import pool from './db/db';
import { ingestHandler, statsHandler, recentHandler } from './handlers';
import { log } from './logger'
import cors from "cors";
import { PORT } from './config/config';



const app = express();
app.use(bodyParser.text({ type: '*/*', limit: '5mb' }));

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "request-id"]
}));



app.use((req, res, next) => {
    const rid = (req.header('request-id') as string) || generateId();
    (req as any).requestId = rid;
    res.setHeader('request-id', rid);
    log(rid, '->', req.method, req.path);
    next();
});

app.post('/ingest', ingestHandler);
app.get('/stats', statsHandler);
app.get('/recent', recentHandler);

const port = Number(PORT || 3000);

async function ensureMigrations() {
    try {
        const sqlPath = path.join(__dirname, '..', 'migrations.sql');
        if (fs.existsSync(sqlPath)) {
            const sql = fs.readFileSync(sqlPath, 'utf8');
            await pool.query(sql);
            console.log('Migrations applied');
        }
    } catch (e) {
        console.error('Migration error', e);
    }
}

app.listen(port, async () => {
    console.log('Server started on', port);
    await ensureMigrations();
});

function generateId() {
    return Math.random().toString(36).substring(2, 10);
}