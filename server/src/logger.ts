export function log(requestId: string, ...args: any[]) {
    const prefix = `[${new Date().toISOString()}] [${requestId}]`;
    console.log(prefix, ...args);
}