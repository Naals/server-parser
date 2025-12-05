import { ParsedTx } from './type/types';

export function parsePaymentsFile(text: string): ParsedTx[] {
    const lines = text.split(/\r?\n/);

    const records: ParsedTx[] = [];
    let cursor: Record<string, string> | null = null;


    function flush() {
        if (!cursor) return;
        const v = Number(cursor['V'] || '0');
        const tid = cursor['TID'] || '';
        const ts = cursor['TS'] || '';
        const amt = Number(cursor['AMT'] || '0');
        const cur = cursor['CUR'] || '';
        const s = cursor['S'] || '';

        let status: ParsedTx['status'] = 'UNKNOWN';
        let errorCode: string | null = null;
        if (s.startsWith('ERR:')) {
            status = 'ERROR';
            errorCode = s.substring(4) || null;
        } else if (s === 'SUCCESS') {
            status = 'SUCCESS';
        } else if (s === 'NEW') {
            status = 'NEW';
        } else {
            status = s;
        }

        records.push({
            terminalId: tid,
            version: v,
            timestamp: ts,
            amount: amt,
            currency: cur,
            status,
            rawStatus: s,
            errorCode,
        });

        cursor = null;
    }

    for (const raw of lines) {
        const line = raw.trim();
        if (!line) continue;
        if (line === '#PAYMENT') {
            if (cursor) flush();
            cursor = {};
            continue;
        }
        const eq = line.indexOf('=');
        if (eq === -1) continue;
        const k = line.substring(0, eq);
        const v = line.substring(eq + 1);
        cursor ??= {};
        cursor[k] = v;
    }
    if (cursor) flush();
    return records;
}