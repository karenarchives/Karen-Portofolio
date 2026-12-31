import Link from "next/link";
import { posts } from "@/lib/posts";

export default function Blog() {
  return (
    <section>
      <h1 className="text-3xl sm:text-5xl font-semibold mb-3">Blog</h1>
      <p className="mb-10 dark:text-zinc-400 text-zinc-600">Notes on my projects and organization work.</p>
      <div className="grid sm:grid-cols-2 gap-5">
        {posts.map((p, i) => (
          <Link key={p.slug} href={`/blog/${p.slug}`}
            className={`lift block rounded-xl border overflow-hidden dark:border-zinc-800 border-zinc-200 dark:bg-zinc-950 bg-white ${i === 0 ? "sm:col-span-2" : ""}`}>
            <p className="px-5 py-2 border-b dark:border-zinc-800 border-zinc-200 font-mono text-xs text-zinc-500">~/blog/{p.slug}.md</p>
            <div className="p-5">
              <h2 className={`font-semibold mb-2 ${i === 0 ? "text-2xl sm:text-3xl" : "text-xl"}`}>{p.title}</h2>
              <p className="dark:text-zinc-400 text-zinc-600">{p.summary}</p>
              <p className="mt-4 text-sm text-tertiary-color dark:text-primary-color">Read post</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
