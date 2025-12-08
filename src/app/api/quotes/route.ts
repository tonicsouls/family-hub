import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
    const dataDir = path.join(process.cwd(), 'src/data/homehud');

    if (!fs.existsSync(dataDir)) {
        return NextResponse.json({ error: 'HOMEHUD data directory not found' }, { status: 404 });
    }

    try {
        const files = fs.readdirSync(dataDir);
        // Look for typical quote files
        const quoteFile = files.find(f => f.toLowerCase().includes('quote') || f.toLowerCase().includes('wisdom'));

        if (!quoteFile) {
            return NextResponse.json({ quotes: ["The journey of a thousand miles begins with a single step.", "No quotes file found yet."] });
        }

        const content = fs.readFileSync(path.join(dataDir, quoteFile), 'utf-8');

        // Naive parsing: Assume newlines separate quotes or JSON
        let quotes: string[] = [];

        if (quoteFile.endsWith('.json')) {
            const json = JSON.parse(content);
            quotes = Array.isArray(json) ? json.map(q => q.text || q.quote || q) : [];
        } else {
            quotes = content.split('\n').filter(line => line.trim().length > 10);
        }

        return NextResponse.json({ quotes });

    } catch (error) {
        console.error('Quotes Fetch Error:', error);
        return NextResponse.json({ error: 'Failed to read quotes' }, { status: 500 });
    }
}
