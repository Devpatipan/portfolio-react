import { asset } from '@/lib/asset';
import { contact } from '@/lib/data';

export default function ProfileCard() {
  return (
    <figure className="w-60 shrink-0 rounded-2xl border border-fg/8 bg-card p-2">
      <img src={asset('/profile.jpg')} alt="Patipan Rueangyong" className="w-full aspect-[3/4] object-cover object-top rounded-lg" />
      <figcaption className="flex items-center justify-between px-2 pt-3 pb-1 text-sm">
        <span className="text-fg">Patipan Rueangyong</span>
        <a href={contact.github} target="_blank" rel="noreferrer" className="text-fg-3 hover:text-fg transition-colors">GitHub</a>
      </figcaption>
    </figure>
  );
}
