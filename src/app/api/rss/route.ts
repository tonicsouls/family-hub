import { NextResponse } from 'next/server';
import Parser from 'rss-parser';

const parser = new Parser();

// Whitelisted Feeds (Security: Prevent arbitrary URL fetching)
const FEEDS: Record<string, string> = {
    nasa: 'https://www.nasa.gov/rss/dyn/educationnews.rss',
    pokemon: 'https://www.pokeguardian.com/rss/news', // TCG News
    science: 'https://www.sciencedaily.com/rss/top/science.xml',
    tech: 'https://news.ycombinator.com/rss',
    history: 'https://www.history.com/.rss/full/this-day-in-history',
};

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const feedKey = searchParams.get('source');

    if (!feedKey || !FEEDS[feedKey]) {
        return NextResponse.json({ error: 'Invalid or missing feed source' }, { status: 400 });
    }

    try {
        const feed = await parser.parseURL(FEEDS[feedKey]);

        // Normalize and sanitize data
        const items = feed.items.map(item => ({
            title: item.title,
            link: item.link, // We will still link out for now, OR show content if available
            pubDate: item.pubDate,
            contentSnippet: item.contentSnippet,
            guid: item.guid
        })).slice(0, 10); // Limit to top 10

        return NextResponse.json({
            title: feed.title,
            items: items
        });

    } catch (error) {
        console.error('RSS Fetch Error:', error);
        return NextResponse.json({ error: 'Failed to fetch feed' }, { status: 500 });
    }
}
