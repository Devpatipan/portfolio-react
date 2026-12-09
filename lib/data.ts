export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  badge: string;
  period: string;
  role: string;
  desc: string;
  highlights: string[];
  tags: string[];
  stack?: string[]; // more tech from the repo: not shown, only feeds the skill counts in SkillsGrep
  cover?: string; // card + OG image, path under /public
  logo?: string;
  images?: { src: string; alt: string }[];
  repo?: string;
  note?: string;
  featured?: boolean; // full-width card on the home page
  phone?: boolean; // cover is a portrait phone screenshot -> show in a phone frame
};

export type MiniProject = { title: string; desc: string; tags: string[]; stack?: string[]; link?: string };

const gh = "https://github.com/Devpatipan";

export const projects: Project[] = [
  {
    slug: "c1-cloud",
    featured: true,
    title: "C1 Cloud",
    subtitle: "เว็บเช่า Cloud PC / Cloud Gaming",
    badge: "งานบริษัท",
    period: "พ.ย. – ธ.ค. 2026",
    role: "Frontend Developer",
    desc: "เว็บไซต์และพื้นที่สมาชิกของบริการเช่าคอมพิวเตอร์แรงบนคลาวด์ เล่นเกมหรือทำงานผ่านเว็บได้ทันที รองรับไทย/อังกฤษ และโหมดสว่าง/มืด",
    highlights: [
      "ย้ายหน้าเว็บหลักไปเป็นธีมใหม่ (theme v2) พร้อมจำนวนเครื่องว่างแบบสด",
      "รีดีไซน์พื้นที่สมาชิก: Dashboard, เลือกเครื่อง, เติมเครดิต, ประวัติ, แลกแต้ม, ชวนเพื่อน, เช็กอินรายเดือน, คูปอง",
      "หน้าเครื่อง: แท็บ PC / PS5, ป้ายระดับเครื่องตามรุ่น, ตัวนับเครื่องว่างที่ตรงกับทุกระดับ",
      "ระบบเติมเงินแบบกรอกจำนวนเอง และบอกยอดที่ขาดพร้อมกรอกจำนวนให้อัตโนมัติ",
      "ระบบคิวรอเครื่อง: เวลารอ, คิวหมดอายุ, แถบสถานะคิวทุกหน้า",
      "ธีมเทศกาลลอยกระทงและคริสต์มาส: มาสคอต, ตู้คีบ, minigame, คูปองอีเวนต์ เปิด-ปิดตามวันอัตโนมัติ",
      "การเข้าถึง: รองรับ reduced motion และ screen reader",
    ],
    tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Radix UI"],
    cover: "/projects/c1-cloud/landing.jpg",
    images: [{ src: "/projects/c1-cloud/landing.jpg", alt: "หน้าแรก C1 Cloud Station (ธีมคริสต์มาส)" }],
    note: "งานของบริษัท แสดงเฉพาะระดับฟีเจอร์และหน้าเว็บสาธารณะ ไม่มีโค้ดหรือข้อมูลภายใน",
  },
  {
    slug: "devdonate",
    title: "DevDonate",
    subtitle: "แพลตฟอร์มรับบริจาคสำหรับสตรีมเมอร์",
    badge: "งานวิจัย",
    period: "พ.ย. 2025 – ต.ค. 2026",
    role: "Full-Stack Developer",
    desc: "ระบบบริจาค 2 โหมด: บริจาคให้โปรเจกต์ และบริจาคให้สตรีมเมอร์ พร้อมแจ้งเตือนบน OBS แบบ real-time ปริญญานิพนธ์ วิทยาการคอมพิวเตอร์ มรภ.สุรินทร์",
    highlights: [
      "ชำระเงินผ่าน Omise: บัตร, PromptPay, Internet Banking, TrueMoney",
      "เก็บยอดเงินเป็นสตางค์ (จำนวนเต็ม) มี fee ledger, ระยะพักเงิน, คืนเงินและข้อพิพาทผ่าน webhook",
      "ตรวจลายเซ็น webhook (HMAC) และกันรายการซ้ำ 2 ชั้น (idempotency) + rate limit",
      "OBS alert widget ผ่าน WebSocket พร้อมเสียงอ่าน (TTS) และ QR PromptPay",
      "Dashboard วิเคราะห์ยอด, ระบบถอนเงิน, สิทธิ์ admin / streamer / user",
      "ชุดทดสอบ Jest 20 ไฟล์ ประมาณ 170 test cases",
    ],
    tags: ["Next.js 16", "TypeScript", "MongoDB", "Socket.IO", "Omise", "Jest", "Docker"],
    stack: ["NextAuth", "Zod", "Recharts", "Sentry", "Nodemailer", "Firebase", "Node.js"],
    cover: "/projects/devdonate/home.png",
    logo: "/projects/devdonate/logo.png",
    images: [
      { src: "/projects/devdonate/home.png", alt: "หน้าแรก DevDonate" },
      { src: "/projects/devdonate/donate.png", alt: "หน้าบริจาค" },
      { src: "/projects/devdonate/dashboard.png", alt: "Dashboard ของสตรีมเมอร์" },
      { src: "/projects/devdonate/widget.png", alt: "OBS alert widget" },
      { src: "/projects/devdonate/architecture.webp", alt: "สถาปัตยกรรมระบบ" },
    ],
    note: "repo ส่วนตัว (งานวิจัย) ขอดูโค้ดได้ตอนสัมภาษณ์",
  },
  {
    slug: "devsweep",
    title: "DevSweep",
    subtitle: "เครื่องมือเคลียร์ไฟล์ขยะของนักพัฒนาบน Windows",
    badge: "Open Source",
    period: "ต.ค. 2026",
    role: "ผู้พัฒนาคนเดียว",
    desc: "ค้นหา node_modules, target, .venv และ build cache ที่กินพื้นที่ แล้วย้ายไปกักไว้อย่างปลอดภัย กู้คืนได้ทุกเมื่อ มีทั้ง CLI และแอปเดสก์ท็อป (ไทย/อังกฤษ)",
    highlights: [
      "แยก 3 ระดับ Safe / Skipped / Review — โฟลเดอร์จะเป็น Safe ได้ต้องผ่านทุกเช็ก",
      "เช็ก marker file, .gitignore, symlink/junction, .cleanignore, อายุการแก้ไข และสถานะ git",
      "กักไฟล์ด้วยการ rename บนไดรฟ์เดียวกัน จึงกู้คืนได้ — purge เป็นคำสั่งเดียวที่ลบถาวร",
      "Scanner แบบขนาน (rayon + jwalk) ส่งความคืบหน้าแบบ stream และยกเลิกได้",
      "Frontend ส่งได้แค่ path จึงเปลี่ยนรายการ Skipped ให้เป็น Safe ไม่ได้",
      "CI บน Windows และ benchmark ด้วย criterion",
    ],
    tags: ["Rust", "Tauri 2", "React 19", "TypeScript", "rayon"],
    stack: ["Vite", "GitHub Actions", "clap"],
    cover: "/projects/devsweep/safe.png",
    images: [
      { src: "/projects/devsweep/safe.png", alt: "แท็บ Safe แสดงพื้นที่ที่คืนได้แยกตามภาษา" },
      { src: "/projects/devsweep/skipped.png", alt: "แท็บ Skipped บอกเหตุผลที่ข้ามแต่ละโฟลเดอร์" },
    ],
    repo: `${gh}/DevSweep`,
  },
  {
    slug: "caremate",
    title: "CareMate 2.0",
    subtitle: "แอปดูแลผู้สูงอายุ + กล่องเตือนทานยา IoT",
    badge: "Mobile + IoT",
    period: "ส.ค. – ก.ย. 2026",
    role: "ผู้พัฒนาคนเดียว",
    desc: "แอปมือถือสำหรับลูกหลานที่อยู่ไกล ทำงานคู่กับกล่องเตือนทานยา (KidBright32 / ESP32) ที่บ้านผู้สูงอายุ กดปุ่ม \"ทานแล้ว\" ที่กล่อง แอปเด้งทันที",
    highlights: [
      "ตั้งตารางยา กล่องแจ้งเตือน และส่งสถานะกลับแอปแบบ real-time",
      "แจ้งเตือน push เมื่อลืมทานยา (pg_cron ตรวจทุกช่วงเวลา)",
      "บันทึกความดัน น้ำตาล ชีพจร พร้อมกราฟแนวโน้ม 7/30 วัน",
      "หลายกล่อง หลายผู้ป่วย ตั้ง Wi-Fi กล่องผ่าน captive portal",
      "แยกข้อมูลผู้ดูแลแต่ละคนด้วย Row Level Security, รองรับ PDPA และลบบัญชี",
    ],
    tags: ["Expo", "React Native", "Supabase", "MicroPython", "ESP32"],
    stack: ["TanStack Query", "Expo Router", "PostgreSQL"],
    cover: "/projects/caremate/home.jpg",
    phone: true,
    images: [
      { src: "/projects/caremate/home.jpg", alt: "หน้าแรกของผู้ดูแล" },
      { src: "/projects/caremate/health-bp.jpg", alt: "บันทึกความดัน" },
    ],
    repo: `${gh}/caremate`,
  },
  {
    slug: "dev-cut",
    title: "Dev-Cut",
    subtitle: "ตัดต่อวิดีโอด้วย AI สำหรับ CapCut สั่งงานภาษาไทย",
    badge: "Desktop App",
    period: "ก.ค. – ต.ค. 2026",
    role: "ผู้พัฒนาคนเดียว",
    desc: "ลากคลิปมาวาง พิมพ์สั่งเป็นภาษาไทย ได้โปรเจกต์ CapCut ที่ตัดช่วงเงียบ ใส่ซับไทยแบบ karaoke และแก้ต่อได้ทุกจุด ถอดเสียงไทยในเครื่องแบบออฟไลน์",
    highlights: [
      "ตัดช่วงเงียบตามขอบคำจริง ไม่ทำลายไฟล์ต้นฉบับ",
      "ซับไทย karaoke ไฮไลต์ทีละคำ ถอดเสียงด้วย Thonburian Whisper (ออฟไลน์)",
      "แยกเสียงพูดออกจากเพลงด้วย Demucs เมื่อเจอ BGM",
      "หน้าเลือกสไตล์ซับ กราฟิก และเสียงประกอบ 18 เสียงแบบเห็นภาพจริง",
      "ตัวติดตั้งปุ่มเดียว + launcher (PowerShell/WPF)",
    ],
    tags: ["Python", "faster-whisper", "Demucs", "ffmpeg", "PowerShell"],
    stack: ["PyThaiNLP"],
    cover: "/projects/dev-cut/main.png",
    images: [{ src: "/projects/dev-cut/main.png", alt: "หน้าหลัก Dev-Cut" }],
    note: "ซอฟต์แวร์เชิงพาณิชย์ repo ส่วนตัว",
  },
  {
    slug: "deal-thailand",
    title: "DEAL Thailand",
    subtitle: "แอปตลาดสินค้าเกษตร",
    badge: "Google Play",
    period: "2026",
    role: "Android Developer (Freelance)",
    desc: "แอป Android สำหรับตลาดยางพาราและสินค้าเกษตรไทย มีระบบประมูล real-time ร้านค้าออนไลน์ และชำระเงินผ่าน Google Play",
    highlights: [
      "แก้ระบบ In-App Purchase (5 แพ็กเกจ) ให้ทำงานกับ Google Play Store",
      "Debug ปัญหา SKU ไม่ตรงกันระหว่างแอปกับ Play Console",
      "ทดสอบ Backend API ทั้งระบบ (15+ endpoints) บน Render",
      "แก้การตั้งค่า PKCS#8 key ที่ทำให้ Google API verify ไม่ผ่าน",
    ],
    tags: ["Kotlin", "Jetpack Compose", "Play Billing", "Socket.IO", "Firebase"],
    logo: "/projects/deal/logo.png",
  },
];

export const miniProjects: MiniProject[] = [
  { title: "Donate Alert", desc: "แอปเดสก์ท็อปแจ้งเตือนโดเนทบน OBS รับ event จาก TikTok Live อัปเดตตัวเองอัตโนมัติ", tags: ["Electron", "Next.js", "SQLite"], stack: ["Express", "Socket.IO", "MongoDB", "Recharts", "Zod", "Puppeteer"] },
  { title: "ClaudeGauge", desc: "วิดเจ็ตเล็กบน Windows แสดงการใช้ token ของ Claude Code แบบ always-on-top", tags: ["Rust"], stack: ["Tauri", "TypeScript", "Vite", "GitHub Actions"], link: `${gh}/ClaudeGauge` },
  { title: "Web Security Audit", desc: "Claude Skill เช็กลิสต์ความปลอดภัยเว็บ 50 ข้อ อิง OWASP Top 10 รวมหมวดการชำระเงิน", tags: ["Security", "OWASP"], link: `${gh}/web-security-audit` },
  { title: "AgentOffice ไทย", desc: "ดัดแปลง agent-office (MIT) เป็นภาษาไทย ต่อ LM Studio แทน Ollama — ★59 บน GitHub", tags: ["TypeScript", "LLM"], stack: ["Node.js", "Express", "SQLite", "Jest", "Docker"], link: `${gh}/Agent-office-thai` },
  { title: "ระบบจัดการหอพัก มรภ.สุรินทร์", desc: "จอง-อนุมัติ-จัดห้อง-ค่าใช้จ่าย-แจ้งซ่อม-รายงาน สิทธิ์ 3 ระดับ", tags: ["PHP", "MySQL"], link: `${gh}/hostel-srru` },
  { title: "Smart Farm IoT", desc: "ระบบฟาร์มอัจฉริยะพร้อม dashboard ติดตามค่าเซนเซอร์แบบ real-time", tags: ["Next.js", "Laravel", "MQTT"], stack: ["PHP", "Zustand", "Chart.js", "Leaflet", "JWT", "Docker"] },
  // private repos: no link
  { title: "LibAI ระบบสืบค้นห้องสมุด มรภ.สุรินทร์", desc: "OPAC ใหม่ครอบฐานข้อมูลห้องสมุดเดิมแบบอ่านอย่างเดียว ค้นหาภาษาไทยด้วย Meilisearch เช็กสถานะยืม-คืนสดจาก SQL Server", tags: ["Next.js", "Meilisearch", "SQL Server"], stack: ["TypeScript", "Docker"] },
  { title: "EchoSub", desc: "ทำซับสองภาษาแบบคาราโอเกะจากวิดีโอในเครื่อง ถอดเสียงและแปลในเบราว์เซอร์ทั้งหมด วิดีโอไม่ออกจากเครื่อง", tags: ["Transformers.js", "Next.js", "Web Workers"], stack: ["TypeScript", "Tailwind CSS"] },
  { title: "POSMax Pro", desc: "โปรแกรมขายหน้าร้านบน Windows: ขาย สินค้า สมาชิก รับสต็อกด้วยมือถือ รายงาน และสำรองข้อมูล", tags: ["Electron", "SQLite", "Jest"], stack: ["GitHub Actions", "CodeQL"] },
  { title: "Himmapan Walk", desc: "ตัวละคร third-person เดินและวิ่งในฉาก 3D พร้อม crossfade animation และกล้องตามหลัง", tags: ["Three.js", "React Three Fiber", "Vite"], stack: ["React", "TypeScript"] },
];

export const skills = [
  { cat: "Frontend", icon: "code" as const, items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vite", "Zustand", "TanStack Query", "Radix UI", "Motion", "Chart.js / Recharts", "Three.js / R3F"] },
  { cat: "Mobile", icon: "phone" as const, items: ["Kotlin", "Jetpack Compose", "Expo / React Native", "Google Play Billing", "Firebase FCM"] },
  { cat: "Backend", icon: "server" as const, items: ["Node.js", "Express", "Laravel", "PHP", "Supabase", "PostgreSQL", "MySQL", "MongoDB", "SQLite", "SQL Server", "Meilisearch", "Socket.IO", "MQTT", "REST API", "NextAuth / JWT"] },
  { cat: "Desktop & Tools", icon: "wrench" as const, items: ["Rust", "Tauri", "Electron", "Python", "Transformers.js", "Git / GitHub Actions", "Docker", "Jest"] },
];

// newest first; the first entry is the current job. `slug` links to its project page.
export const timeline: { year: string; title: string; company: string; slug?: string; items: string[]; images?: string[] }[] = [
  { year: "พ.ย. 2026 – ปัจจุบัน", title: "Frontend Developer", company: "C1 Cloud Station", slug: "c1-cloud", items: ["พัฒนาเว็บและพื้นที่สมาชิกด้วย Next.js 16 (150+ commits)", "ระบบเติมเงิน คิวรอเครื่อง และตัวนับเครื่องว่างแบบสด", "ธีมเทศกาล อีเวนต์ minigame และคูปอง เปิด-ปิดตามวันอัตโนมัติ", "รองรับ reduced motion และ screen reader"] },
  { year: "2026", title: "Android Developer (Freelance)", company: "DEAL Thailand App", slug: "deal-thailand", items: ["แก้ระบบ Google Play Billing ให้ชำระเงินและปลดล็อกฟีเจอร์ได้", "ทดสอบ Backend API ทั้งระบบบน Render"] },
  { year: "มี.ค. 2026", title: "Teaching Assistant (TA)", company: "IT รักษ์ป่า — THNIC Academy", items: ["ช่วยสอน IoT และเขียนโปรแกรมให้นักเรียน ม.4-5 จ.ตาก", "สอน Coding ประยุกต์กับการอนุรักษ์ป่า 5 วัน"], images: ["/itforest-5.webp", "/itforest-2.webp", "/itforest-4.webp"] },
  { year: "2025 – 2026", title: "Full-Stack Developer (งานวิจัย)", company: "DevDonate", slug: "devdonate", items: ["ระบบบริจาค Full-Stack ด้วย Next.js + MongoDB", "Payment Gateway (Omise) + แจ้งเตือน real-time"] },
];

export const education = { year: "2023 – ปัจจุบัน", field: "สาขาวิทยาการคอมพิวเตอร์", school: "มหาวิทยาลัยราชภัฏสุรินทร์ (SRRU)" };

// rounded down to a multiple of 5, so the "+" stays true as skills change
const techCount = Math.floor(skills.reduce((n, s) => n + s.items.length, 0) / 5) * 5;

export const stats = [
  { value: 6, suffix: "", label: "ผลงานหลัก" },
  { value: 150, suffix: "+", label: "commits งานบริษัท" },
  { value: 170, suffix: "+", label: "test cases (DevDonate)" },
  { value: techCount, suffix: "+", label: "เทคโนโลยี" },
];

// Filled from app/blog/<slug>/page.mdx — keep title/desc in sync with each post's metadata.
// newest first; `project` is the project slug the post goes behind the scenes of
export const posts: { slug: string; title: string; desc: string; tag: string; date: string; project?: string }[] = [
  { slug: "devsweep-safety-first", title: "DevSweep ตัดสินยังไงว่าโฟลเดอร์ไหนลบได้", desc: "เบื้องหลังการแบ่ง Safe / Skipped / Review ของ DevSweep เครื่องมือ Rust บน Windows ที่ล้าง node_modules, target, .venv โดยไม่แตะงานของผู้ใช้", tag: "Rust", date: "ต.ค. 2026", project: "devsweep" },
  { slug: "omise-webhook-idempotency", title: "รับเงินผ่าน Omise ให้ไม่นับซ้ำ: สตางค์, HMAC และ idempotency", desc: "เส้นทางของเงินบริจาคหนึ่งรายการใน DevDonate ตั้งแต่ตัดบัตรผ่าน Omise ตรวจลายเซ็น webhook กันการบันทึกซ้ำ จนถึงเด้ง alert บน OBS ผ่าน Socket.IO", tag: "Full-Stack", date: "ก.ย. 2026", project: "devdonate" },
  { slug: "esp32-supabase-realtime", title: "กล่องยา ESP32 คุยกับแอป Expo ผ่าน Supabase", desc: "เบื้องหลัง CareMate: กล่องเตือนยา KidBright32 ที่เขียนด้วย MicroPython คุยกับแอปผู้ดูแลผ่าน Edge Functions, Realtime, pg_cron และ RLS ของ Supabase", tag: "IoT", date: "ก.ย. 2026", project: "caremate" },
];

export const contact = {
  email: "panitan05499@srru.ac.th",
  phone: "097-929-6288",
  github: gh,
  githubName: "Devpatipan",
};
