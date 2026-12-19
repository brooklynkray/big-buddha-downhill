// Talks to the online leaderboard: submit a finished run, fetch the top times. Everything is checked server-side.
import { LEADERBOARD } from '../leaderboard.config';

export type BoardMode = 'race' | 'solo';
export interface BoardRow { rank: number; name: string; time_ms: number; coconuts: number; is_me: boolean; players: number }
export type SubmitResult = { ok: true; rank: number; players: number } | { ok: false; error: string };

export const leaderboardOn = () => !!LEADERBOARD.url && !!LEADERBOARD.key;

/** A random id this device keeps, so a player counts once on the board (no personal data). */
export function clientId(): string {
  let id = localStorage.getItem('bbd-client');
  if (!id) {
    id = crypto.randomUUID?.() ?? 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0; return (c === 'x' ? r : (r & 3) | 8).toString(16);
    });
    localStorage.setItem('bbd-client', id);
  }
  return id;
}

export const getName = () => localStorage.getItem('bbd-name') ?? '';
export const setName = (n: string) => localStorage.setItem('bbd-name', n);

/** Same rule as the server: 2 to 14 letters (English or Thai), numbers, spaces, - _ . */
export const cleanName = (n: string) => n.replace(/\s+/g, ' ').trim();
export const nameOk = (n: string) => /^[A-Za-z0-9฀-๿ _.-]{2,14}$/.test(cleanName(n));

async function rpc<T>(fn: string, body: unknown): Promise<T> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json', apikey: LEADERBOARD.key };
  if (LEADERBOARD.key.startsWith('eyJ')) headers.Authorization = `Bearer ${LEADERBOARD.key}`; // older Supabase "anon" keys
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 8000);
  try {
    const r = await fetch(`${LEADERBOARD.url}/rest/v1/rpc/${fn}`, { method: 'POST', headers, body: JSON.stringify(body), signal: ctl.signal });
    if (!r.ok) throw new Error(`leaderboard ${r.status}`);
    return (await r.json()) as T;
  } finally { clearTimeout(t); }
}

export function submitScore(o: { name: string; mode: BoardMode; timeMs: number; coconuts: number; splits: number[]; version: number }): Promise<SubmitResult> {
  return rpc<SubmitResult>('submit_score', {
    p_client: clientId(), p_name: cleanName(o.name), p_mode: o.mode, p_time_ms: Math.round(o.timeMs),
    p_coconuts: o.coconuts, p_splits: o.splits.map(Math.round), p_version: o.version,
  });
}

export function fetchBoard(mode: BoardMode, limit = 10): Promise<BoardRow[]> {
  return rpc<BoardRow[]>('get_leaderboard', { p_mode: mode, p_client: clientId(), p_limit: limit });
}

export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
