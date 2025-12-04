import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../auth/[...nextauth]/route';

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const GNEWS_API_KEY = process.env.GNEWS_API_KEY;
  if (!GNEWS_API_KEY) {
    console.error('GNEWS_API_KEY is not set in environment variables.');
    return NextResponse.json({ message: 'Server configuration error' }, { status: 500 });
  }

  // Define search parameters for GNews.io
  const query = 'pokemon';
  const lang = 'en';
  const country = 'us';
  const max = 5; // Limiting to 5 articles for a concise display

  const gnewsApiUrl = `https://gnews.io/api/v4/search?q=${query}&lang=${lang}&country=${country}&max=${max}&token=${GNEWS_API_KEY}`;

  try {
    const response = await fetch(gnewsApiUrl);
    if (!response.ok) {
      const errorData = await response.json();
      console.error('GNews API error:', errorData);
      return NextResponse.json({ message: `Failed to fetch news from GNews API: ${errorData.errors?.join(', ')}` }, { status: response.status });
    }

    const data = await response.json();
    
    // Process and filter the articles for kid-friendliness
    // For simplicity, we'll just return the articles as-is for now,
    // assuming basic keyword search results in appropriate content.
    // Advanced filtering would require more complex NLP or manual curation.
    const filteredArticles = data.articles.map((article: any) => ({
      title: article.title,
      description: article.description,
      url: article.url,
      image: article.image,
      publishedAt: article.publishedAt,
      content: article.content, // GNews provides full content
    }));

    return NextResponse.json(filteredArticles);

  } catch (error) {
    console.error('Error fetching Pokémon news:', error);
    return NextResponse.json({ message: 'Internal server error while fetching news' }, { status: 500 });
  }
}
