'use client';
import { useState } from 'react';

// Many recruiters use webmail, where mailto: opens nothing useful: let them copy the address instead.
export default function CopyEmail({ email, className }: { email: string; className: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={() => navigator.clipboard.writeText(email).then(() => { setDone(true); setTimeout(() => setDone(false), 2000); })}
      className={className}
    >
      <span aria-live="polite">{done ? 'คัดลอกแล้ว' : 'คัดลอกอีเมล'}</span>
    </button>
  );
}
