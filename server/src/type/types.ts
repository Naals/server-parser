export type ParsedTx = {
    terminalId: string;
    version: number;
    timestamp: string; 
    amount: number;
    currency: string;
    status: 'NEW' | 'SUCCESS' | 'ERROR' | string;
    rawStatus: string;
    errorCode?: string | null;
};