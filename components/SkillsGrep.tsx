'use client';
import { useState } from 'react';
import Link from 'next/link';
import Icon, { type IconName } from './Icon';
import type { Project, MiniProject } from '@/lib/data';

// Skills as proof, not progress bars: pick a skill and the terminal greps ~/projects for the work that used it.
// Matching reads each project's tags, description and highlights, so new projects are picked up with no extra data.
type Skill = { cat: string; icon: IconName; items: string[] };
type Hit = { key: string; name: string; label: string; meta: string; href?: string; external?: boolean };

// skills whose wording differs from the project tags
const ALIAS: Record<string, string[]> = {
  'Expo / React Native': ['Expo', 'React Native'],
  'Google Play Billing': ['Play Billing'],
  'Firebase FCM': ['Firebase'],
  'Git / GitHub Actions': ['GitHub Actions'],
  'Chart.js / Recharts': ['Chart.js', 'Recharts'],
  'NextAuth / JWT': ['NextAuth', 'JWT'],
  'Three.js / R3F': ['Three.js', 'React Three Fiber'],
  // no project names these directly: Supabase is Postgres, Socket.IO servers and Electron run on Node
  PostgreSQL: ['PostgreSQL', 'Supabase'],
  'Node.js': ['Node.js', 'Express', 'Socket.IO', 'Electron'],
  'REST API': ['REST', 'API'],
};
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// whole-word match; "React" must not count "React Native"
const matches = (text: string, term: string) => new RegExp(`(^|[^\\w.])${esc(term)}(?![\\w]| native)`, 'i').test(text);

export default function SkillsGrep({ skills, projects, miniProjects }: { skills: Skill[]; projects: Project[]; miniProjects: MiniProject[] }) {
  const corpus = [
    ...projects.map(p => ({ text: [...p.tags, ...(p.stack ?? []), p.desc, ...p.highlights].join(' · '), hit: { key: p.slug, name: `${p.slug}/`, label: p.title, meta: p.period, href: `/projects/${p.slug}/` } })),
    ...miniProjects.map(m => ({ text: [...m.tags, ...(m.stack ?? []), m.desc].join(' · '), hit: { key: m.title, name: 'misc/', label: m.title, meta: 'งานอื่น ๆ', href: m.link, external: true } })),
  ];
  const find = (skill: string): Hit[] => {
    const terms = ALIAS[skill] ?? [skill];
    return corpus.filter(c => terms.some(t => matches(c.text, t))).map(c => c.hit);
  };
  const found = Object.fromEntries(skills.flatMap(s => s.items).map(item => [item, find(item)]));
  const [picked, setPicked] = useState('Next.js');
  const hits = found[picked] ?? [];

  return (
    <div className="grid lg:grid-cols-[1fr_minmax(0,480px)] gap-8 lg:gap-12 items-start">
      <div className="space-y-8">
        {skills.map(s => (
          <div key={s.cat}>
            <h3 className="flex items-center gap-2 text-sm font-medium text-fg-2 mb-3"><Icon name={s.icon} className="w-4 h-4 text-fg-3" />{s.cat}</h3>
            <div className="flex flex-wrap gap-2">
              {s.items.map(item => {
                const on = item === picked, n = found[item].length;
                return (
                  <button
                    key={item}
                    onClick={() => setPicked(item)}
                    aria-pressed={on}
                    className={`inline-flex items-center gap-2 h-9 px-3 rounded-md border text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint ${on ? 'border-mint/30 bg-mint/10 text-mint' : 'border-fg/8 bg-raised text-fg-2 hover:text-fg hover:border-fg/20'}`}
                  >
                    {item}
                    {n > 0 && <span className={`font-mono text-xs tabular-nums ${on ? 'text-mint/70' : 'text-fg-3'}`}>{n}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        <p className="text-sm text-fg-3">ตัวเลขคือจำนวนผลงานบนเว็บนี้ที่ใช้ทักษะนั้น กดเพื่อดูว่าใช้ที่ไหน</p>
      </div>

      {/* on phones the terminal sits above the skills and stays pinned under the navbar, so every tap shows its result */}
      <div className="order-first lg:order-none sticky top-20 lg:top-24 z-10 rounded-2xl border border-fg/8 bg-card overflow-hidden">
        <div className="flex items-center gap-2 h-10 px-4 border-b border-fg/8">
          <span className="w-2.5 h-2.5 rounded-full bg-fg/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-fg/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-fg/15" />
          <span className="ml-auto font-mono text-xs text-fg-3">patipan@dev: ~/skills</span>
        </div>
        {/* keyed on the skill so the command types out and the results print again on every pick */}
        <div key={picked} className="p-4 lg:p-5 font-mono text-sm leading-6 min-h-60 lg:min-h-80" aria-live="polite">
          <p className="w-fit animate-[type_0.35s_steps(24)_both]">
            <span className="text-fg-3">$</span> <span className="text-fg-2">grep -rl</span> <span className="text-mint">&quot;{picked}&quot;</span> <span className="text-fg-2">~/projects</span>
          </p>
          <ul className="mt-3 animate-[print_0.3s_steps(6)_0.35s_both]">
            {hits.map(h => {
              const row = (
                <>
                  <span className="w-28 shrink-0 truncate text-fg-3">{h.name}</span>
                  <span className="min-w-0 flex-1 truncate font-sans text-fg">{h.label}</span>
                  <span className="hidden sm:block shrink-0 font-sans text-xs text-fg-3">{h.meta}</span>
                </>
              );
              const cls = 'flex items-center gap-3 -mx-2 px-2 py-1.5 rounded-md';
              return (
                <li key={h.key}>
                  {h.href
                    ? h.external
                      ? <a href={h.href} target="_blank" rel="noreferrer" className={`${cls} transition-colors hover:bg-fg/[0.04]`}>{row}</a>
                      : <Link href={h.href} className={`${cls} transition-colors hover:bg-fg/[0.04]`}>{row}</Link>
                    : <div className={cls}>{row}</div>}
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-fg-3 animate-[print_0.1s_0.65s_both]">
            {hits.length ? `— ${hits.length} ผลงาน` : '— ยังไม่มีผลงานบนเว็บนี้ที่ใช้ทักษะนี้'}
          </p>
          <p className="mt-1 animate-[print_0.1s_0.7s_both]"><span className="text-fg-3">$</span> <span aria-hidden className="inline-block w-2 h-4 align-middle bg-mint animate-[blink_1s_steps(1)_infinite]" /></p>
        </div>
      </div>
    </div>
  );
}
