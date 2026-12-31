import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/lib/posts";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default function Post({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) notFound();
  return (
    <article className="max-w-3xl mx-auto">
      <Link href="/blog" className="text-sm underline text-zinc-500">Back to blog</Link>
      <h1 className="text-3xl sm:text-5xl font-semibold leading-tight mt-6 mb-4">{post.title}</h1>
      <p className="text-lg mb-8 pb-8 border-b dark:border-zinc-800 border-zinc-200 dark:text-zinc-400 text-zinc-600">{post.summary}</p>
      {post.body.map((t) => (
        <p key={t} className="mb-5 leading-loose dark:text-zinc-300 text-zinc-700">{t}</p>
      ))}
      {"files" in post && post.files && (
        <>
          <h2 className="text-2xl font-semibold mt-12 mb-5">Documents</h2>
          <ul className="grid sm:grid-cols-3 gap-4">
            {post.files.map((f) => (
              <li key={f.href}>
                <a href={f.href} target="_blank" rel="noreferrer"
                  className="lift flex flex-col h-full rounded-xl border p-4 dark:border-zinc-800 border-zinc-200 dark:bg-zinc-950 bg-white">
                  <span className="font-mono text-2xl mb-3 text-tertiary-color dark:text-primary-color" aria-hidden>.pdf</span>
                  <span className="font-semibold leading-snug">{f.label.replace(" (PDF)", "")}</span>
                  <span className="mt-auto pt-3 text-sm text-zinc-500">Open document</span>
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </article>
  );
}
