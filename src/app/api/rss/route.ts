import { NextResponse } from 'next/server';
import { fetchRssSource, isValidRssSource } from '@/lib/sources/rss';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const feedKey = searchParams.get('source');

  if (!feedKey || !isValidRssSource(feedKey)) {
    return NextResponse.json({ error: 'Invalid or missing feed source' }, { status: 400 });
  }

  try {
    const result = await fetchRssSource(feedKey, 10);
    return NextResponse.json({
      title: result.feedTitle,
      items: result.items.map((item) => ({
        title: item.title,
        link: item.link,
        pubDate: item.pubDate,
        contentSnippet: item.summary,
        guid: item.guid,
      })),
    });
  } catch (error) {
    console.error('RSS Fetch Error:', error);
    return NextResponse.json({ error: 'Failed to fetch feed' }, { status: 500 });
  }
}
