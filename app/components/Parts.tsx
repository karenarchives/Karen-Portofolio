import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaExternalLinkAlt, FaYoutube, FaFacebook, FaTiktok, FaHeart } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SiLinktree } from "react-icons/si";
import { Slide } from "../animation/Slide";
import { socials, projects, profile } from "@/lib/data";
import { getProjects } from "@/lib/github";

const socialIcons: Record<string, React.ElementType> = {
  GitHub: FaGithub, LinkedIn: FaLinkedin, Instagram: FaInstagram, Linktree: SiLinktree, Email: FaEnvelope, YouTube: FaYoutube, X: FaXTwitter, Facebook: FaFacebook, TikTok: FaTiktok, Saweria: FaHeart,
};

export function Socials() {
  return (
    <ul className="flex flex-wrap gap-3 my-8">
      {socials.map((s) => {
        const Icon = socialIcons[s.label];
        return (
        <li key={s.label}>
          <a href={s.url} target="_blank" rel="noreferrer noopener" className="lift pop flex items-center gap-x-2 text-sm border rounded-md px-4 py-2 dark:bg-primary-bg bg-zinc-100 dark:border-zinc-800 border-zinc-200 hover:underline">
            <Icon aria-hidden />
            {s.label}
          </a>
        </li>
        );
      })}
    </ul>
  );
}

export async function ProjectGrid({ limit }: { limit?: number }) {
  // Beranda (pakai limit) tetap menampilkan project pilihan
  const list = limit ? projects.slice(0, limit) : await getProjects();
  return (
    <div className="grid lg:grid-cols-3 sm:grid-cols-2 gap-4">
      {list.map((p, i) => (
        <Slide key={p.title} delay={(i % 3) * 0.1} className="h-full">
        <article className="lift h-full border rounded-lg p-4 dark:bg-primary-bg bg-secondary-bg dark:border-zinc-800 border-zinc-200">
          <h3 className="text-lg font-semibold mb-2">{p.title}</h3>
          <p className="text-xs text-zinc-500 mb-2">{p.tech}</p>
          <p className="text-sm dark:text-zinc-400 text-zinc-600">{p.desc}</p>
          <div className="flex gap-4 mt-3 text-sm">
            <a href={p.repo} target="_blank" rel="noreferrer noopener" className="pop flex items-center gap-x-1 hover:underline"><FaGithub aria-hidden /> Source code</a>
            {p.url && <a href={p.url} target="_blank" rel="noreferrer noopener" className="pop flex items-center gap-x-1 hover:underline"><FaExternalLinkAlt aria-hidden /> Live demo</a>}
          </div>
        </article>
        </Slide>
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t dark:border-zinc-800 border-zinc-200 mt-32">
      <div className="max-w-6xl mx-auto md:px-16 px-6 py-16 text-center">
        <h2 className="text-2xl font-semibold mb-2">Let&rsquo;s work together</h2>
        <p className="text-zinc-500">Open to work and freelance projects.</p>
        <ul className="flex flex-wrap justify-center gap-3 my-8">
          {socials.map((s) => {
            const Icon = socialIcons[s.label];
            return (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noreferrer noopener" aria-label={s.label} title={s.label}
                  className="lift pop flex p-3 text-lg rounded-full border dark:border-zinc-800 border-zinc-200">
                  <Icon aria-hidden />
                </a>
              </li>
            );
          })}
        </ul>
        <small className="block text-zinc-500">
          Copyright &copy; {profile.name} {new Date().getFullYear()}. Design based on{" "}
          <a href="https://victoreke.com" className="underline">victoreke.com</a>
        </small>
      </div>
    </footer>
  );
}
