'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  ['about', 'เกี่ยวกับ'], ['skills', 'ทักษะ'], ['projects', 'ผลงาน'],
  ['experience', 'ประสบการณ์'], ['blog', 'บทความ'], ['contact', 'ติดต่อ'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const home = usePathname() === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Escape closes the mobile menu, like any other popup
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Transparent over the hero; solid dark once scrolled, on subpages, or with the mobile menu open.
  const solid = scrolled || !home || open;

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-colors duration-150 ${solid ? 'bg-page/85 backdrop-blur-md border-b border-fg/8' : 'bg-transparent'}`}>
      <div className="max-w-[1100px] mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-base font-semibold text-fg">Patipan.dev</Link>
        <div id="site-menu" className={`${open ? 'flex' : 'hidden'} md:flex flex-col md:flex-row absolute md:static top-16 left-0 right-0 bg-page md:bg-transparent px-6 py-3 md:p-0 md:gap-8 border-b border-fg/8 md:border-0`}>
          {links.map(([id, label]) => (
            <Link key={id} href={`/#${id}`} onClick={() => setOpen(false)} className="py-3 md:py-0 text-base md:text-sm transition-colors duration-150 text-fg-2 hover:text-fg">{label}</Link>
          ))}
        </div>
        <button onClick={() => setOpen(!open)} aria-label={open ? 'ปิดเมนู' : 'เปิดเมนู'} aria-expanded={open} aria-controls="site-menu" className="md:hidden -mr-2 w-11 h-11 flex items-center justify-center rounded-lg text-2xl text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint">{open ? '×' : '☰'}</button>
      </div>
    </nav>
  );
}
