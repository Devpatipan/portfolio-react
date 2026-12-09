import Link from "next/link";
import PathLabel from "@/components/PathLabel";
import PostFooter from "@/components/PostFooter";

// Each post is app/blog/<slug>/page.mdx; its `metadata.title` is shown by the browser tab,
// and the post body starts with the title as `#` heading.
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="pt-28 pb-20 px-6">
      <article className="max-w-[760px] mx-auto">
        <Link href="/#blog" className="text-sm text-fg-2 hover:text-fg transition-colors">← บทความทั้งหมด</Link>
        <PathLabel className="mt-8" />
        <div className="prose mt-2">{children}</div>
        <PostFooter />
      </article>
    </main>
  );
}
