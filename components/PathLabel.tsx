'use client';
import { usePathname } from 'next/navigation';

// The site's signature: the page's path as a folder on the dev's machine, e.g. ~/blog/devsweep-safety-first
export default function PathLabel({ className = '' }: { className?: string }) {
  return <p className={`font-mono text-sm text-fg-3 ${className}`}>~{usePathname().replace(/\/$/, '')}</p>;
}
