import { getDb } from '@/lib/db';
import { getLocalDateString } from '@/lib/date';

export interface EmailIngestPayload {
  subject: string;
  body: string;
  from?: string;
  member_slug?: string;
  received_at?: string;
}

export interface IngestedEmailRecord {
  id: number;
  source: string;
  member_slug: string;
  title: string;
  summary: string;
  cyd_headline: string;
  feed_date: string;
}

/**
 * Cleans an incoming email body (strips HTML tags & excessive whitespace) and
 * stores it as a daily `email` feed item in SQLite.
 */
export function ingestEmailUpdate(payload: EmailIngestPayload): IngestedEmailRecord {
  const subject = payload.subject?.trim();
  const rawBody = payload.body?.trim();

  if (!subject || !rawBody) {
    throw new Error('Both email subject and body are required');
  }

  const cleanBody = rawBody
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const summary = cleanBody.length > 280 ? `${cleanBody.slice(0, 277)}...` : cleanBody;
  const cydHeadline = subject.length > 42 ? `${subject.slice(0, 39)}...` : subject;
  const memberSlug = (payload.member_slug || 'family').toLowerCase();
  const feedDate = getLocalDateString();

  const db = getDb();
  const info = db
    .prepare(
      `INSERT INTO feed_items (source, member_slug, title, summary, cyd_headline, feed_date, raw_json)
       VALUES ('email', ?, ?, ?, ?, ?, ?)`
    )
    .run(memberSlug, subject, summary, cydHeadline, feedDate, JSON.stringify(payload));

  return {
    id: Number(info.lastInsertRowid),
    source: 'email',
    member_slug: memberSlug,
    title: subject,
    summary,
    cyd_headline: cydHeadline,
    feed_date: feedDate,
  };
}
