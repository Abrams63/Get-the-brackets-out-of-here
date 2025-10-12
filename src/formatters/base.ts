// src/formatters/base.ts

export function normalizeCode(code: string): string {
    return code.replace(/\r\n/g, '\n').trim();
}

export function extractBracedBlocks(code: string): string[] {
    const regex = /\b(if|else\s+if|else|while|for|switch|try|catch|finally|do)\s*\([^{]*\)\s*\{[^}]*\}/gms;
    return code.match(regex) ?? [];
}
