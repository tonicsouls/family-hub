import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../auth/[...nextauth]/route';

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const civilizations = [
    { name: 'Indus Valley Civilization', wikiTitle: 'Indus Valley Civilisation' },
    { name: 'Mesopotamia', wikiTitle: 'Mesopotamia' },
    { name: 'Ancient Egypt', wikiTitle: 'Ancient Egypt' },
    { name: 'Ancient China', wikiTitle: 'History of China' }, // Broader title for ancient China
    { name: 'Bronze Age Collapse', wikiTitle: 'Late Bronze Age collapse' }, // Adding for context
    { name: 'Roman Empire', wikiTitle: 'Roman Empire' }, // Initial request
    { name: 'Byzantine Empire', wikiTitle: 'Byzantine Empire' }, // Initial request
  ];

  const wikipediaBaseUrl = 'https://en.wikipedia.org/w/api.php';
  const articles: any[] = [];

  try {
    for (const civ of civilizations) {
      const params = new URLSearchParams({
        action: 'query',
        format: 'json',
        prop: 'extracts',
        exintro: 'true',
        explaintext: 'true',
        titles: civ.wikiTitle,
      });

      const response = await fetch(`${wikipediaBaseUrl}?${params.toString()}`);
      if (!response.ok) {
        console.error(`Failed to fetch Wikipedia article for ${civ.name}:`, response.statusText);
        continue;
      }
      const data = await response.json();
      const page = Object.values(data.query.pages)[0] as any;

      if (page && !page.missing) {
        articles.push({
          title: civ.name,
          summary: page.extract,
          url: `https://en.wikipedia.org/wiki/${encodeURIComponent(civ.wikiTitle)}`,
          wikipediaId: page.pageid,
        });
      } else {
        console.warn(`Wikipedia article for ${civ.wikiTitle} not found.`);
      }
    }

    return NextResponse.json(articles);

  } catch (error) {
    console.error('Error fetching historical content:', error);
    return NextResponse.json({ message: 'Internal server error while fetching historical content' }, { status: 500 });
  }
}
