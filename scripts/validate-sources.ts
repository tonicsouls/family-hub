
import fs from 'fs';
import path from 'path';
import sourcesData from '../src/data/sources.json';

async function validateSources() {
    console.log('🔍 Starting Content Source Validation...');
    console.log(`Checking ${sourcesData.totalSources} sources...`);

    const results = {
        valid: 0,
        invalid: 0,
        errors: [] as string[]
    };

    const categories = ['isaac', 'nigel'];

    for (const user of categories) {
        // @ts-ignore
        const userData = sourcesData.categories[user];
        for (const tierKey of Object.keys(userData.tiers)) {
            const tier = userData.tiers[tierKey];
            console.log(`\nChecking ${user} - ${tier.name}...`);

            for (const source of tier.sources) {
                try {
                    process.stdout.write(`  Checking ${source.topic.substring(0, 30)}... `);

                    const controller = new AbortController();
                    const timeoutId = setTimeout(() => controller.abort(), 5000); // 5s timeout

                    const response = await fetch(source.url, {
                        method: 'HEAD',
                        signal: controller.signal
                    });

                    clearTimeout(timeoutId);

                    if (response.ok || response.status === 405 || response.status === 403) {
                        // 405/403 often mean "I exist but don't like bots", which is "valid" for our purpose
                        console.log('✅ OK');
                        results.valid++;
                    } else {
                        console.log(`❌ ${response.status}`);
                        results.invalid++;
                        results.errors.push(`${source.topic}: HTTP ${response.status}`);
                    }
                } catch (error) {
                    console.log('❌ Error');
                    results.invalid++;
                    // @ts-ignore
                    results.errors.push(`${source.topic}: ${error.message}`);
                }
            }
        }
    }

    console.log('\n--- VALIDATION SUMMARY ---');
    console.log(`✅ Valid Content: ${results.valid}`);
    console.log(`❌ Invalid/Unreachable: ${results.invalid}`);

    if (results.errors.length > 0) {
        console.log('\nIssues Found:');
        results.errors.forEach(e => console.log(`- ${e}`));
    }
}

validateSources();
