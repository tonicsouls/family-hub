import { getDb } from '@/lib/db';
import { getLocalDateString, getLocalDisplayDate, getLocalTimeString } from '@/lib/date';
import { adjustPokemonXp, getPokemonProfile } from '@/lib/pokemon';

export interface CydHabitItem {
  id: number;
  name: string;
  done: boolean;
  xp: number;
}

export interface CydSnapshot {
  time: string;
  date: string;
  member: string;
  buddy: {
    id: number;
    name: string;
    level: number;
    xp: number;
    next_level_xp: number;
  };
  habits: CydHabitItem[];
  next_event: {
    title: string;
    date: string;
    time: string | null;
    member: string;
  } | null;
  headline: string;
  banner: string | null;
}

/**
 * Generates a flat, <2KB JSON snapshot for an ESP32 CYD (320x240) display.
 */
export function buildCydSnapshot(memberSlug = 'isaac'): CydSnapshot {
  const db = getDb();
  const today = getLocalDateString();
  const slug = memberSlug.toLowerCase();

  const habits = db
    .prepare(
      `SELECT h.id, h.name, h.xp_value,
              CASE WHEN he.id IS NOT NULL THEN 1 ELSE 0 END as done
       FROM habits h
       LEFT JOIN habit_entries he ON he.habit_id = h.id AND he.entry_date = ?
       WHERE h.active = 1 AND (h.member_slug = ? OR h.member_slug = 'family')
       ORDER BY h.sort_order ASC, h.id ASC
       LIMIT 4`
    )
    .all(today, slug) as Array<{ id: number; name: string; xp_value: number; done: number }>;

  const feedRow = db
    .prepare(
      `SELECT cyd_headline, title FROM feed_items
       WHERE (member_slug = ? OR member_slug = 'family')
       ORDER BY feed_date DESC, id DESC LIMIT 1`
    )
    .get(slug) as { cyd_headline: string | null; title: string } | undefined;

  const bannerRow = db
    .prepare('SELECT message FROM cyd_banners WHERE active = 1 ORDER BY id DESC LIMIT 1')
    .get() as { message: string } | undefined;

  const nextEventRow = db
    .prepare(
      `SELECT title, event_date, event_time, member_slug FROM events
       WHERE event_date >= ? AND (member_slug = ? OR member_slug = 'family')
       ORDER BY event_date ASC, event_time ASC, id ASC LIMIT 1`
    )
    .get(today, slug) as
    | { title: string; event_date: string; event_time: string | null; member_slug: string }
    | undefined;

  const poke = getPokemonProfile(slug);
  const nextLevelXp = poke.buddy_level * 100;

  return {
    time: getLocalTimeString(),
    date: getLocalDisplayDate(),
    member: slug,
    buddy: {
      id: poke.buddy_id,
      name: poke.buddy_name,
      level: poke.buddy_level,
      xp: poke.xp,
      next_level_xp: nextLevelXp,
    },
    habits: habits.map((h) => ({
      id: h.id,
      name: h.name.slice(0, 22),
      done: Boolean(h.done),
      xp: h.xp_value,
    })),
    next_event: nextEventRow
      ? {
          title: nextEventRow.title.slice(0, 28),
          date: nextEventRow.event_date,
          time: nextEventRow.event_time,
          member: nextEventRow.member_slug,
        }
      : null,
    headline: (feedRow?.cyd_headline || feedRow?.title || 'Ready for a great day!').slice(0, 42),
    banner: bannerRow?.message ? bannerRow.message.slice(0, 42) : null,
  };
}

/**
 * Toggles a habit or todo from CYD or Android and updates the member's Pokémon XP.
 */
export function toggleTrackerItem(kind: 'habit' | 'todo', id: number) {
  const db = getDb();
  const today = getLocalDateString();

  if (kind === 'habit') {
    const habit = db
      .prepare('SELECT id, member_slug, xp_value FROM habits WHERE id = ?')
      .get(id) as { id: number; member_slug: string; xp_value: number } | undefined;
    if (!habit) {
      throw new Error(`Habit ${id} not found`);
    }

    const existing = db
      .prepare('SELECT id FROM habit_entries WHERE habit_id = ? AND entry_date = ?')
      .get(id, today) as { id: number } | undefined;

    if (existing) {
      db.prepare('DELETE FROM habit_entries WHERE id = ?').run(existing.id);
      const profile = adjustPokemonXp(habit.member_slug, -habit.xp_value, -5);
      return { kind, id, done: false, profile };
    }

    db.prepare('INSERT INTO habit_entries (habit_id, entry_date) VALUES (?, ?)').run(id, today);
    const profile = adjustPokemonXp(habit.member_slug, habit.xp_value, 5);
    return { kind, id, done: true, profile };
  }

  const todo = db
    .prepare('SELECT id, member_slug, is_completed, xp_value FROM todos WHERE id = ?')
    .get(id) as { id: number; member_slug: string; is_completed: number; xp_value: number } | undefined;
  if (!todo) {
    throw new Error(`Todo ${id} not found`);
  }

  const nextCompleted = todo.is_completed ? 0 : 1;
  db.prepare('UPDATE todos SET is_completed = ? WHERE id = ?').run(nextCompleted, id);
  const deltaXp = nextCompleted ? todo.xp_value : -todo.xp_value;
  const profile = adjustPokemonXp(todo.member_slug, deltaXp, nextCompleted ? 3 : -3);
  return { kind, id, done: Boolean(nextCompleted), profile };
}
