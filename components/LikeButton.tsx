'use client';
import { useEffect, useState } from 'react';

// Site-wide like counter stored in Supabase (see supabase/likes.sql). Talks to the REST RPC endpoint with fetch, no SDK.
// Without NEXT_PUBLIC_SUPABASE_URL / _ANON_KEY the button still works locally but shows no count (never a fake one);
// with them, the count appears once it reaches SHOW_FROM.
// ponytail: one like per browser via localStorage only, no server-side per-visitor limit; add an IP/rate check in like_site() if it gets spammed.
const SB_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const STORE = 'site-liked';
const SHOW_FROM = 50; // a tiny count reads as "nobody likes this", so only show it once it's worth showing

const rpc = (fn: string) =>
  fetch(`${SB_URL}/rest/v1/rpc/${fn}`, {
    method: 'POST',
    headers: { apikey: KEY!, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
    body: '{}',
  }).then(r => (r.ok ? (r.json() as Promise<number>) : Promise.reject(r.status)));

export default function LikeButton() {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState<number | null>(null);
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage only exists on the client
    setLiked(localStorage.getItem(STORE) === '1');
    if (SB_URL && KEY) rpc('get_likes').then(setCount).catch(() => {});
  }, []);

  const like = () => {
    if (liked) return;
    setLiked(true);
    setPulse(p => p + 1);
    localStorage.setItem(STORE, '1');
    if (!SB_URL || !KEY) return;
    setCount(c => (c ?? 0) + 1); // optimistic
    rpc('like_site').then(setCount).catch(() => setCount(c => (c ?? 1) - 1));
  };

  return (
    <button
      onClick={like}
      aria-pressed={liked}
      aria-label={liked ? 'ถูกใจเว็บนี้แล้ว' : 'กดถูกใจเว็บนี้'}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 duration-150 focus-visible:ring-mint ${liked ? 'border-mint/30 bg-mint/10 text-mint' : 'border-fg/8 bg-card text-fg-2 hover:border-fg/20 hover:text-fg'}`}
    >
      <span className="relative grid place-items-center w-5 h-5">
        {pulse > 0 && <span key={pulse} aria-hidden className="absolute inset-0 rounded-full bg-mint/50 animate-[heart-ring_0.6s_var(--ease-out)_forwards]" />}
        <svg key={`h${pulse}`} viewBox="0 0 24 24" aria-hidden className={`w-5 h-5 ${pulse ? 'animate-[heart-pop_0.4s_var(--ease-out)]' : ''}`} fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M12 21s-7.5-4.6-9.5-9.2C1 8.2 3.4 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.6 0 6 3.7 4.5 7.3C19.5 16.4 12 21 12 21z" />
        </svg>
      </span>
      <span className="text-sm tabular-nums">
        {count !== null && count >= SHOW_FROM ? count.toLocaleString('th-TH') : liked ? 'ขอบคุณครับ' : 'ถูกใจเว็บนี้'}
      </span>
    </button>
  );
}
