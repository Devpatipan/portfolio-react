import Link from "next/link";
import CountUp from "@/components/CountUp";
import FadeIn from "@/components/FadeIn";
import ProfileCard from "@/components/ProfileCard";
import Gallery from "@/components/Gallery";
import ProjectsBento from "@/components/ProjectsBento";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import { asset } from "@/lib/asset";
import { personSchema } from "@/lib/seo";
import { projects, miniProjects, skills, timeline, stats, posts, contact } from "@/lib/data";

const card = "rounded-2xl border border-fg/8 bg-card transition-colors duration-150 hover:border-fg/20";
const btn = "inline-flex items-center gap-2 h-12 px-5 rounded-lg font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-page";
const btnPrimary = `${btn} bg-mint text-deep hover:bg-mint/85`;
const btnSecondary = `${btn} bg-raised text-fg border border-fg/8 hover:bg-fg/10`;

// The one bright thing on the page: a terminal that prints the portrait (public/portrait-glyph.webp, drawn in code characters).
function Terminal() {
  return (
    <div className="rounded-2xl border border-fg/8 bg-card overflow-hidden">
      <div className="flex items-center gap-2 h-10 px-4 border-b border-fg/8">
        <span className="w-2.5 h-2.5 rounded-full bg-fg/15" />
        <span className="w-2.5 h-2.5 rounded-full bg-fg/15" />
        <span className="w-2.5 h-2.5 rounded-full bg-fg/15" />
        <span className="ml-auto font-mono text-xs text-fg-3">patipan@dev: ~</span>
      </div>
      <div className="p-5 font-mono text-sm leading-6">
        <p><span className="text-fg-3">$</span> <span className="text-fg-2">cat me.txt</span></p>
        {/* lighten blend drops the image's darker navy into the card colour, so it has no visible edge */}
        <img src={asset("/portrait-glyph.webp")} alt="ภาพปฏิภาณวาดด้วยอักขระโค้ด" width={880} height={880} className="my-3 w-full h-auto mix-blend-lighten animate-[print_0.9s_steps(28)_0.3s_both]" />
        {/* the next three lines print one by one once the portrait is out */}
        <div className="animate-[print_0.3s_steps(3)_1.2s_both]">
          <p><span className="text-fg-3">$</span> <span className="text-fg-2">cat status.txt</span></p>
          <p className="text-fg"><span className="text-mint">✓</span> พร้อมฝึกงาน → งานประจำ</p>
          <p><span className="text-fg-3">$</span> <span aria-hidden className="inline-block w-2 h-4 align-middle bg-mint animate-[blink_1s_steps(1)_infinite]" /></p>
        </div>
      </div>
    </div>
  );
}

// Signature: every section is a folder on the dev's machine.
function SectionTitle({ path, text }: { path: string; text: string }) {
  return (
    <div className="mb-12">
      <p className="font-mono text-sm text-fg-3">~/{path}</p>
      <h2 className="mt-2 text-3xl font-medium text-fg">{text}</h2>
    </div>
  );
}

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <main>
      <JsonLd data={personSchema} />
      {/* Hero */}
      <header className="min-h-svh flex items-center pt-24 pb-16 md:pt-16 md:pb-0">
        <div className="w-full max-w-[1100px] mx-auto px-6 grid md:grid-cols-[1fr_minmax(0,440px)] gap-12 items-center">
          <div>
            <p className="text-fg-2">สวัสดีครับ ผมชื่อ</p>
            <h1 className="mt-3 text-[40px] md:text-[64px] font-medium leading-[1.05] tracking-[-0.03em] text-fg">Patipan Rueangyong</h1>
            <p className="mt-3 text-lg text-fg-2">ปฏิภาณ เรืองยงค์</p>
            <p className="mt-6 font-mono text-sm text-fg-3">Frontend · Mobile · Full-Stack Developer</p>
            <p className="mt-3 max-w-[36rem] text-fg-2 leading-7">
              นักศึกษาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยราชภัฏสุรินทร์
              ทำงานจริงทั้งเว็บบริษัทด้วย Next.js, แอป Android บน Google Play และเครื่องมือ open source
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className={btnPrimary}>ดูผลงาน</a>
              <a href="#contact" className={btnSecondary}>ติดต่อผม</a>
            </div>
          </div>
          {/* no FadeIn here: the portrait is the first big paint, keep it visible before JS loads */}
          <Terminal />
        </div>
      </header>

      {/* Stats */}
      <section className="py-12 border-y border-fg/8 bg-deep">
        <div className="max-w-[1100px] mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(s => (
            <div key={s.label}>
              <div className="text-3xl md:text-4xl font-medium text-fg tabular-nums"><CountUp to={s.value} duration={1.5} suffix={s.suffix} /></div>
              <p className="mt-1 text-sm text-fg-3">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-6 scroll-mt-16">
        <div className="max-w-[1100px] mx-auto">
          <SectionTitle path="about" text="เกี่ยวกับผม" />
          <FadeIn className="flex flex-col md:flex-row items-start gap-10 md:gap-16">
            <ProfileCard />
            <div className="flex-1 max-w-[40rem]">
              <p className="text-fg-2 leading-7">
                ผมชอบสร้างของที่คนใช้งานได้จริง ตอนนี้ทำ frontend ให้เว็บเช่า Cloud PC ด้วย Next.js
                เคยแก้ระบบชำระเงินของแอปบน Google Play และทำเครื่องมือ open source ของตัวเอง
              </p>
              <ul className="mt-8 space-y-6">
                {[
                  { title: "Frontend / Full-Stack", desc: "Next.js, React, TypeScript, Tailwind — ตั้งแต่หน้า landing ระบบสมาชิก จนถึงระบบเติมเงินในงานจริง" },
                  { title: "Mobile & IoT", desc: "Kotlin + Jetpack Compose และ Expo เชื่อมอุปกรณ์ ESP32 ผ่าน Supabase แบบ real-time" },
                  { title: "แก้ปัญหาให้จบ", desc: "ระบบชำระเงินที่กันรายการซ้ำ มีเทสต์ครอบคลุม และออกแบบโดยคิดเรื่องความปลอดภัยก่อน" },
                ].map(c => (
                  <li key={c.title} className="border-l border-fg/12 pl-4">
                    <h3 className="font-medium text-fg">{c.title}</h3>
                    <p className="mt-1 text-sm text-fg-2">{c.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-24 px-6 bg-deep scroll-mt-16">
        <div className="max-w-[1100px] mx-auto">
          <SectionTitle path="skills" text="ทักษะ" />
          <div className="grid md:grid-cols-2 gap-4">
            {skills.map((s, i) => (
              <FadeIn key={s.cat} delay={i * 0.05}>
                <div className={`${card} p-6 h-full`}>
                  <h3 className="flex items-center gap-2 text-sm font-medium text-fg-2 mb-4"><Icon name={s.icon} className="w-4 h-4 text-fg-3" />{s.cat}</h3>
                  <div className="flex flex-wrap gap-2">
                    {s.items.map(item => <span key={item} className="bg-raised text-fg-2 px-3 py-1 rounded-md text-sm">{item}</span>)}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Projects — bento grid (see components/ProjectsBento.tsx) */}
      <section id="projects" className="py-24 px-6 scroll-mt-16">
        <div className="max-w-[1100px] mx-auto">
          <SectionTitle path="projects" text="ผลงาน" />
          <ProjectsBento projects={projects} miniProjects={miniProjects} />
        </div>
      </section>

      {/* Experience — line + dots on the left, the current job's dot in mint */}
      <section id="experience" className="py-24 px-6 bg-deep scroll-mt-16">
        <div className="max-w-[760px] mx-auto">
          <SectionTitle path="experience" text="ประสบการณ์" />
          <ol className="relative border-l border-fg/12 ml-1 space-y-6">
            {timeline.map((t, i) => (
              <li key={t.company} className="relative pl-6 md:pl-8">
                <span aria-hidden className={`absolute -left-[5px] top-7 w-2.5 h-2.5 rounded-full ${i === 0 ? "bg-mint" : "bg-fg-3"}`} />
                <FadeIn delay={Math.min(i, 5) * 0.05}>
                  <div className={`${card} p-6`}>
                    <p className="font-mono text-xs text-fg-3">{t.year}</p>
                    <h3 className="mt-2 text-lg font-medium text-fg">{t.title}</h3>
                    <p className="text-sm text-fg-2">{t.company}</p>
                    <ul className="mt-4 space-y-2 text-sm text-fg-2">
                      {t.items.map(item => <li key={item} className="flex items-start gap-3"><span aria-hidden className="mt-2 w-1 h-1 rounded-full bg-fg-3 shrink-0" />{item}</li>)}
                    </ul>
                    {t.images && <Gallery images={t.images.map((src, j) => ({ src, alt: `${t.company} ${j + 1}` }))} />}
                  </div>
                </FadeIn>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Blog */}
      <section id="blog" className="py-24 px-6 scroll-mt-16">
        <div className="max-w-[1100px] mx-auto">
          <SectionTitle path="blog" text="บทความ" />
          <div className="grid md:grid-cols-3 gap-4">
            {posts.map((post, i) => (
              <FadeIn key={post.slug} delay={i * 0.05}>
                <Link href={`/blog/${post.slug}/`} className={`${card} p-6 h-full flex flex-col`}>
                  <p className="font-mono text-xs text-fg-3">{post.tag}</p>
                  <h3 className="mt-3 mb-2 font-medium leading-snug text-fg">{post.title}</h3>
                  <p className="text-sm text-fg-2 mb-4 flex-1 line-clamp-3">{post.desc}</p>
                  <p className="text-xs text-fg-3">{post.date} · อ่านต่อ →</p>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6 bg-deep scroll-mt-16">
        <div className="max-w-[1100px] mx-auto">
          <SectionTitle path="contact" text="ติดต่อ" />
          <div className="grid md:grid-cols-3 gap-4 mb-12">
            {([
              { icon: "mail", title: "Email", value: contact.email, href: `mailto:${contact.email}` },
              { icon: "call", title: "Phone", value: contact.phone, href: `tel:${contact.phone.replaceAll("-", "")}` },
              { icon: "github", title: "GitHub", value: contact.githubName, href: contact.github },
            ] as const).map((c, i) => (
              <FadeIn key={c.title} delay={i * 0.05}>
                <a href={c.href} {...(c.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })} className={`${card} flex items-center gap-4 p-5`}>
                  <span className="w-10 h-10 shrink-0 rounded-lg bg-raised text-fg-2 flex items-center justify-center"><Icon name={c.icon} className="w-[18px] h-[18px]" /></span>
                  <span className="min-w-0">
                    <span className="block text-sm text-fg-3">{c.title}</span>
                    <span className="block text-sm text-fg break-all">{c.value}</span>
                  </span>
                </a>
              </FadeIn>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <p className="text-lg text-fg-2">พร้อมเริ่มฝึกงาน และต่อยอดเป็นพนักงานประจำ</p>
            <a href={`mailto:${contact.email}`} className={`${btnPrimary} w-fit`}><Icon name="mail" className="w-[18px] h-[18px]" />ส่ง Email หาผม</a>
          </div>
        </div>
      </section>
    </main>
  );
}
