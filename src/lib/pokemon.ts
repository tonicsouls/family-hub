import { getDb } from '@/lib/db';

export interface PokemonProfile {
  member_slug: string;
  buddy_id: number;
  buddy_name: string;
  buddy_level: number;
  xp: number;
  coins: number;
  unlocked_ids: number[];
}

/**
 * Fetches a member's Pokémon profile, creating a default if missing.
 */
export function getPokemonProfile(memberSlug: string): PokemonProfile {
  const db = getDb();
  const row = db
    .prepare('SELECT * FROM pokemon_profiles WHERE member_slug = ?')
    .get(memberSlug) as
    | {
        member_slug: string;
        buddy_id: number;
        buddy_name: string;
        buddy_level: number;
        xp: number;
        coins: number;
        unlocked_ids_json: string;
      }
    | undefined;

  if (!row) {
    db.prepare(
      `INSERT INTO pokemon_profiles (member_slug, buddy_id, buddy_name, buddy_level, xp, coins, unlocked_ids_json)
       VALUES (?, 25, 'Pikachu', 1, 0, 0, '[25]')`
    ).run(memberSlug);
    return {
      member_slug: memberSlug,
      buddy_id: 25,
      buddy_name: 'Pikachu',
      buddy_level: 1,
      xp: 0,
      coins: 0,
      unlocked_ids: [25],
    };
  }

  let unlocked: number[] = [];
  try {
    unlocked = JSON.parse(row.unlocked_ids_json || '[]');
  } catch {
    unlocked = [];
  }

  return {
    member_slug: row.member_slug,
    buddy_id: row.buddy_id,
    buddy_name: row.buddy_name,
    buddy_level: row.buddy_level,
    xp: row.xp,
    coins: row.coins,
    unlocked_ids: unlocked,
  };
}

/**
 * Adjusts XP and coins for a member (can be positive or negative on toggle-off).
 * Every 100 XP increases buddy_level by 1 (minimum level 1).
 */
export function adjustPokemonXp(memberSlug: string, deltaXp: number, deltaCoins = 0): PokemonProfile {
  const db = getDb();
  const current = getPokemonProfile(memberSlug);
  const newXp = Math.max(0, current.xp + deltaXp);
  const newCoins = Math.max(0, current.coins + deltaCoins);
  const newLevel = Math.max(1, 1 + Math.floor(newXp / 100));

  db.prepare(
    `UPDATE pokemon_profiles
     SET xp = ?, coins = ?, buddy_level = ?, updated_at = CURRENT_TIMESTAMP
     WHERE member_slug = ?`
  ).run(newXp, newCoins, newLevel, memberSlug);

  return {
    ...current,
    xp: newXp,
    coins: newCoins,
    buddy_level: newLevel,
  };
}
