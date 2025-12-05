import { Request, Response } from 'express';
import pool from './db/db';
import { parsePaymentsFile } from './parser';
import { log } from './logger';

export async function ingestHandler(req: Request, res: Response) {
    const requestId = (req.header('request-id') as string) || generateId();
    log(requestId, 'ingest called');

    const text = typeof req.body === 'string' ? req.body : '';
    if (!text) {
        log(requestId, 'empty body');
        return res.status(400).json({ error: 'empty file', requestId });
    }

    const rows = parsePaymentsFile(text);
    if (!rows.length) {
        log(requestId, 'no rows parsed');
        return res.status(400).json({ error: 'no transactions parsed', requestId });
    }

    const validRows = rows.filter((r, i) => {
        if (!r.timestamp || Number.isNaN(Date.parse(r.timestamp))) {
            log(requestId, `row ${i} skipped: invalid timestamp "${r.timestamp}"`);
            return false;
        }
        if (!r.terminalId || !r.currency || !r.amount) {
            log(requestId, `row ${i} skipped: missing fields`);
            return false;
        }
        return true;
    });

    if (!validRows.length) {
        log(requestId, 'no valid rows to insert');
        return res.status(400).json({ error: 'all rows invalid', requestId });
    }

    const client = await pool.connect();
    try {
        await client.query('BEGIN');
        const insertText =
            `INSERT INTO transactions 
             (terminal_id, version, ts, amount, currency, status, raw_status, error_code)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`;

        for (const r of validRows) {
            await client.query(insertText, [
                r.terminalId,
                r.version,
                r.timestamp,
                r.amount,
                r.currency,
                r.status,
                r.rawStatus,
                r.errorCode
            ]);
        }

        await client.query('COMMIT');
        log(requestId, `inserted ${validRows.length} rows`);
        return res.status(200).json({ inserted: validRows.length, requestId });

    } catch (e) {
        await client.query('ROLLBACK');
        log(requestId, 'db error', e);
        return res.status(500).json({ error: 'db error', requestId });
    } finally {
        client.release();
    }
}


export async function statsHandler(req: Request, res: Response) {
    const requestId = (req.header('request-id') as string) || generateId();
    log(requestId, 'stats called');
    try {
        const q = `SELECT status, SUM(amount::numeric) AS total_amount, COUNT(*) AS cnt FROM transactions GROUP BY status`;
        const result = await pool.query(q);
        const out: Record<string, { total: string; count: number }> = {};
        for (const row of result.rows) {
            out[row.status] = { total: row.total_amount, count: Number(row.cnt) };
        }
        return res.json({ stats: out, requestId });
    } catch (e) {
        log(requestId, 'stats db error', e);
        return res.status(500).json({ error: 'db error', requestId });
    }
}


export async function recentHandler(req: Request, res: Response) {
    const requestId = (req.header('request-id') as string) || generateId();
    log(requestId, 'recent called');
    try {
        const result = await pool.query(`SELECT id, terminal_id as "terminalId", version, ts as "timestamp", amount, currency, status, raw_status as "rawStatus", error_code as "errorCode" FROM transactions ORDER BY ts DESC LIMIT 200`);
        return res.json({ rows: result.rows, requestId });
    } catch (e) {
        log(requestId, 'recent db error', e);
        return res.status(500).json({ error: 'db error', requestId });
    }
}

function generateId() {
    return Math.random().toString(36).substring(2, 10);
}