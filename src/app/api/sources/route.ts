import { NextResponse } from 'next/server';
import sourcesData from '@/data/sources.json';

/**
 * Handles GET requests to fetch all content sources.
 * Query params:
 *   - user: 'isaac' | 'nigel' - Filter by user
 *   - tier: 'tier1_daily' | 'tier2_interactive' | 'tier3_deepdive' - Filter by tier
 *   - category: string - Filter by category (e.g., 'science', 'gaming', 'ai')
 */
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const user = searchParams.get('user');
        const tier = searchParams.get('tier');
        const category = searchParams.get('category');

        let result: {
            sources: typeof sourcesData.categories.isaac.tiers.tier1_daily.sources;
            meta: typeof sourcesData.categoryMeta;
            totalCount: number;
        } = {
            sources: [],
            meta: sourcesData.categoryMeta,
            totalCount: 0
        };

        // Get sources based on filters
        const users = user ? [user] : ['isaac', 'nigel'];

        for (const u of users) {
            const userData = sourcesData.categories[u as keyof typeof sourcesData.categories];
            if (!userData) continue;

            const tiers = tier ? [tier] : Object.keys(userData.tiers);

            for (const t of tiers) {
                const tierData = userData.tiers[t as keyof typeof userData.tiers];
                if (!tierData) continue;

                let sources = tierData.sources;

                // Filter by category if specified
                if (category) {
                    sources = sources.filter((s: { category: string }) => s.category === category);
                }

                result.sources.push(...sources);
            }
        }

        result.totalCount = result.sources.length;

        return NextResponse.json(result);
    } catch (error) {
        console.error('Failed to fetch sources:', error);
        return NextResponse.json({ message: 'Failed to fetch sources' }, { status: 500 });
    }
}
