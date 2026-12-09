import Link from "next/link";
import FadeIn from "./FadeIn";
import Icon from "./Icon";
import { asset } from "@/lib/asset";
import { contact, type Project, type MiniProject } from "@/lib/data";

// Bento layout — 1 col (mobile) → 2 (md) → 4 (lg). Order follows `projects` in lib/data.ts:
// lg:  [ C1 2x2 ][ DevDonate 2x1 ]
//      [        ][ Sweep ][ Care ]
//      [ Dev-Cut 2x1 ][ DEAL ][ Folder → other works ]
const span: Record<string, string> = {
  "c1-cloud": "row-span-2 md:col-span-2",
  devdonate: "md:col-span-2",
  "dev-cut": "md:col-span-2",
};

const tile = "group relative block h-full overflow-hidden rounded-2xl border border-fg/8 bg-card transition-colors duration-150 hover:border-fg/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint";

// Visual layer of a tile: screenshot (whole band for the featured tile), phone screenshot in a frame, or the logo.
function Visual({ p }: { p: Project }) {
  if (p.cover && p.phone) {
    return (
      <div className="absolute inset-x-0 top-5 flex justify-center">
        <div className="w-28 rounded-[20px] border-4 border-raised bg-raised overflow-hidden">
          <img src={asset(p.cover)} alt="" loading="lazy" className="w-full h-28 object-cover object-[50%_6%]" />
        </div>
      </div>
    );
  }
  if (p.cover && p.featured) {
    // Featured tile is ~square but the screenshot is wide: show it whole and centered as a top band, text sits below.
    return (
      <div className="absolute inset-x-0 top-0">
        <img src={asset(p.cover)} alt="" loading="lazy" className="w-full aspect-[25/12] object-cover object-center opacity-80 transition-opacity duration-150 group-hover:opacity-100" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-card to-transparent" />
      </div>
    );
  }
  if (p.cover) {
    return <img src={asset(p.cover)} alt="" loading="lazy" className={`absolute inset-0 w-full h-full object-cover object-top opacity-70 transition-opacity duration-150 group-hover:opacity-90`} />;
  }
  return (
    <div className="absolute inset-x-0 top-8 flex justify-center">
      {p.logo && <img src={asset(p.logo)} alt="" className="w-20 h-20 rounded-2xl object-contain" />}
    </div>
  );
}

function Tile({ p }: { p: Project }) {
  return (
    <Link href={`/projects/${p.slug}/`} className={tile}>
      <Visual p={p} />
      {/* text sits on a dark fade so it stays readable over any screenshot (contrast ≥ 4.5:1) */}
      <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6 pt-16 bg-gradient-to-t from-deep via-deep/90 to-transparent">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="px-1.5 py-0.5 rounded bg-raised font-mono text-[11px] text-fg-2">{p.badge}</span>
          <span className="text-[11px] text-fg-3">{p.period}</span>
        </div>
        <h3 className={`font-medium text-fg ${p.featured ? "text-2xl lg:text-3xl" : "text-lg"}`}>{p.title}</h3>
        <p className="text-sm text-fg-2 line-clamp-1">{p.subtitle}</p>
        {p.featured && (
          <ul className="mt-3 space-y-1 text-sm text-fg-2">
            {p.highlights.slice(0, 3).map(h => <li key={h} className="flex items-start gap-3"><span aria-hidden className="mt-2 w-1 h-1 rounded-full bg-fg-3 shrink-0" /><span className="line-clamp-1">{h}</span></li>)}
          </ul>
        )}
        <div className="flex items-center gap-2 mt-3">
          <div className="flex gap-1.5 min-w-0 overflow-hidden">{p.tags.slice(0, p.featured ? 4 : 3).map(t => <span key={t} className="shrink-0 whitespace-nowrap px-2 py-0.5 rounded bg-raised text-fg-2 text-[11px]">{t}</span>)}</div>
          <span className="ml-auto shrink-0 text-fg-3 text-lg transition-[color,transform] duration-150 group-hover:text-mint group-hover:translate-x-1" aria-hidden>→</span>
        </div>
      </div>
    </Link>
  );
}

// Folder that opens on hover/focus and floats the titles of the smaller works out like papers.
// Touch screens get no hover, so the papers already peek out by default.
function FolderTile({ items }: { items: string[] }) {
  const papers = items.slice(0, 3);
  const fan = ["-rotate-6 group-hover:-translate-x-10 group-hover:-rotate-12", "group-hover:-translate-y-4", "rotate-6 group-hover:translate-x-10 group-hover:rotate-12"];
  return (
    <a href="#other-work" className={`${tile} flex flex-col justify-end gap-4 p-6`}>
      <div className="relative mx-auto w-40 h-24 [perspective:600px]">
        {/* back of the folder + tab */}
        <div className="absolute left-0 -top-3 w-16 h-5 rounded-t-lg bg-[#262c3a]" />
        <div className="absolute inset-0 rounded-xl rounded-tl-none bg-[#262c3a]" />
        {/* papers */}
        {papers.map((t, i) => (
          <div key={t} style={{ transitionDelay: `${i * 60}ms` }} className={`absolute left-1/2 top-3 w-28 -ml-14 rounded-md bg-fg px-2 py-1.5 -translate-y-3 transition-transform duration-500 ease-(--ease-out) group-hover:-translate-y-10 group-focus-visible:-translate-y-10 ${fan[i]}`}>
            <span className="block text-[11px] leading-tight font-medium text-deep line-clamp-2">{t}</span>
            <span className="block mt-1 h-1 w-10 rounded bg-fg-3/30" />
          </div>
        ))}
        {/* front flap tilts open */}
        <div className="absolute inset-x-0 bottom-0 h-[78%] rounded-xl origin-bottom bg-gradient-to-b from-[#3a4256] to-[#2c3344] transition-transform duration-500 ease-(--ease-out) group-hover:[transform:rotateX(-28deg)] group-focus-visible:[transform:rotateX(-28deg)]" />
      </div>
      <span>
        <span className="block text-lg font-medium text-fg">งานอื่น ๆ</span>
        <span className="block text-sm text-fg-2">อีก {items.length} ชิ้น · Desktop, IoT, Web →</span>
      </span>
    </a>
  );
}

export default function ProjectsBento({ projects, miniProjects }: { projects: Project[]; miniProjects: MiniProject[] }) {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-[230px] lg:auto-rows-[250px] gap-4">
        {projects.map((p, i) => (
          <FadeIn key={p.slug} delay={Math.min(i, 5) * 0.05} className={`h-full ${span[p.slug] ?? ""}`}>
            <Tile p={p} />
          </FadeIn>
        ))}
        <FadeIn delay={0.25} className="h-full">
          <FolderTile items={miniProjects.map(m => m.title)} />
        </FadeIn>
      </div>

      <div id="other-work" className="flex items-baseline justify-between mt-16 mb-4 scroll-mt-24">
        <h3 className="text-sm font-medium text-fg-2">งานอื่น ๆ</h3>
        <a href={contact.github} target="_blank" rel="noreferrer" className="text-sm text-fg-2 hover:text-fg transition-colors">ดูทั้งหมดบน GitHub →</a>
      </div>
      <ul className="grid md:grid-cols-2 gap-x-8 border-t border-fg/8">
        {miniProjects.map(m => {
          const body = (
            <>
              <span className="min-w-0">
                <span className="block font-medium text-fg">{m.title}</span>
                <span className="text-sm text-fg-2 line-clamp-1">{m.desc}</span>
              </span>
              <span className="shrink-0 font-mono text-xs text-fg-3">{m.tags[0]}</span>
              {m.link && <Icon name="github" className="w-4 h-4 shrink-0 text-fg-3" />}
            </>
          );
          const cls = "flex items-center gap-4 py-4 border-b border-fg/8";
          return (
            <li key={m.title}>
              {m.link
                ? <a href={m.link} target="_blank" rel="noreferrer" className={`${cls} group transition-colors duration-150 hover:bg-fg/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint rounded`}>{body}</a>
                : <div className={cls}>{body}</div>}
            </li>
          );
        })}
      </ul>
    </>
  );
}
