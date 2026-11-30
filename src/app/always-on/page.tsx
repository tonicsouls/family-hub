"use client";

import React, { useEffect, useState, FormEvent } from 'react';
import QuotesEngine from "@/components/QuotesEngine";

interface HubEvent {
  id: number;
  member_slug: string;
  title: string;
  event_date: string;
  event_time: string | null;
  color: string;
}

interface FeedItem {
  id: number;
  source: string;
  member_slug: string;
  title: string;
  summary: string;
  url?: string;
}

export default function AlwaysOnPage() {
  const [events, setEvents] = useState<HubEvent[]>([]);
  const [feed, setFeed] = useState<FeedItem[]>([]);
  const [title, setTitle] = useState('');
  const [eventDate, setEventDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [eventTime, setEventTime] = useState('');
  const [memberSlug, setMemberSlug] = useState('family');
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const [evRes, feedRes] = await Promise.all([
        fetch('/api/v1/events'),
        fetch('/api/v1/feed'),
      ]);
      if (evRes.ok) {
        const evData = await evRes.json();
        setEvents(evData.events || []);
      }
      if (feedRes.ok) {
        const feedData = await feedRes.json();
        setFeed((feedData.items || []).slice(0, 6));
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddEvent = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const res = await fetch('/api/v1/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: title.trim(),
        event_date: eventDate,
        event_time: eventTime.trim() || null,
        member_slug: memberSlug,
      }),
    });
    if (res.ok) {
      setTitle('');
      setEventTime('');
      await loadData();
    }
  };

  const handleDeleteEvent = async (id: number) => {
    const res = await fetch(`/api/v1/events/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setEvents((prev) => prev.filter((ev) => ev.id !== id));
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Always-On Family Hub</h1>
          <p className="text-slate-600 text-sm">Upcoming reminders &amp; daily boys&apos; RSS highlights</p>
        </div>
      </div>

      {/* Upcoming Calendar Reminders */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Upcoming Reminders &amp; Calendar</h2>
          <span className="text-xs font-medium bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full">
            Synced to CYD
          </span>
        </div>

        <form onSubmit={handleAddEvent} className="grid grid-cols-1 md:grid-cols-5 gap-2">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Reminder (e.g. Soccer Practice)"
            className="md:col-span-2 px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-900"
          />
          <input
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            className="px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-900"
          />
          <input
            type="text"
            value={eventTime}
            onChange={(e) => setEventTime(e.target.value)}
            placeholder="Time (e.g. 5:00 PM)"
            className="px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-900"
          />
          <div className="flex gap-2">
            <select
              value={memberSlug}
              onChange={(e) => setMemberSlug(e.target.value)}
              className="px-2 py-2 border border-slate-300 rounded-lg text-sm text-slate-900 bg-white"
            >
              <option value="family">Family</option>
              <option value="isaac">Isaac</option>
              <option value="nigel">Nigel</option>
              <option value="dad">Dad</option>
            </select>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700"
            >
              Add
            </button>
          </div>
        </form>

        {loading ? (
          <p className="text-sm text-slate-500">Loading reminders...</p>
        ) : events.length === 0 ? (
          <p className="text-sm text-slate-500">No upcoming reminders yet. Add one above!</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {events.map((ev) => (
              <div key={ev.id} className="py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="px-3 py-1.5 rounded-lg bg-slate-100 text-center min-w-[90px]">
                    <div className="text-xs font-semibold text-slate-600">{ev.event_date}</div>
                    {ev.event_time && <div className="text-xs text-slate-500">{ev.event_time}</div>}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{ev.title}</p>
                    <p className="text-xs uppercase tracking-wide text-blue-600 font-medium">{ev.member_slug}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteEvent(ev.id)}
                  className="text-xs text-slate-400 hover:text-red-600 px-2 py-1"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Boys RSS & Daily Feed Highlights */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Boys&apos; Daily RSS Highlights</h2>
        {feed.length === 0 ? (
          <p className="text-sm text-slate-500">No feed items cached yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {feed.map((item) => (
              <div key={item.id} className="p-3 rounded-lg border border-slate-200 bg-slate-50">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                  <span className="uppercase font-semibold text-indigo-600">{item.member_slug}</span>
                  <span>{item.source}</span>
                </div>
                <p className="font-semibold text-slate-900 text-sm">{item.title}</p>
                <p className="text-xs text-slate-600 mt-1 line-clamp-2">{item.summary}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <QuotesEngine />
    </div>
  );
}
