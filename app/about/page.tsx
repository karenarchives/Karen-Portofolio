import { FaJava, FaCode, FaImage, FaHashtag } from "react-icons/fa";
import { SiHtml5, SiCss3, SiJavascript, SiTailwindcss, SiPhp, SiPython, SiMysql, SiFirebase, SiGit, SiGithub, SiLinux, SiVisualstudiocode, SiCanva } from "react-icons/si";
import { profile, education, ambassadors, organizations, certifications } from "@/lib/data";

const icons: Record<string, React.ElementType> = {
  HTML: SiHtml5, CSS: SiCss3, JavaScript: SiJavascript, "Tailwind CSS": SiTailwindcss, PHP: SiPhp, Python: SiPython,
  Java: FaJava, MySQL: SiMysql, Firebase: SiFirebase, Git: SiGit, GitHub: SiGithub, Linux: SiLinux,
  "VS Code": SiVisualstudiocode, Canva: SiCanva, "Image Editing": FaImage, "Social Media": FaHashtag,
};

export default function About() {
  return (
    <section className="max-w-3xl">
      <img src="/karen.webp" alt={profile.name} width={280} height={373} className="w-full max-w-[280px] rounded-2xl mb-8 framed" />
      <h1 className="text-3xl sm:text-5xl font-semibold mb-8">About me</h1>
      {profile.about.map((t) => <p key={t} className="mb-4 leading-loose dark:text-zinc-400 text-zinc-600">{t}</p>)}
      <h2 className="text-2xl font-semibold mt-10 mb-5">Me</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-sm sm:max-w-none">
        {[
          ["/about/mirror.webp", "Mirror selfie"],
          ["/about/car.webp", "Beside a wrapped car"],
          ["/about/itb.webp", "At the Institut Teknologi Bandung monument"],
        ].map(([src, text]) => (
          <figure key={src} className="frame">
            <img src={src} alt={`${profile.name}: ${text}`} loading="lazy" className="w-full aspect-[3/4] object-cover rounded-[13px]" />
          </figure>
        ))}
      </div>
      <h2 className="text-2xl font-semibold mt-10 mb-4">My laptop</h2>
      <div className="grid sm:grid-cols-2 gap-4 items-start">
        {[
          ["/laptop-setup.webp", "My desk setup: Lenovo LOQ, Gamen Titan 5 keyboard, cooling pad, and headset"],
          ["/laptop-loq.webp", "Lenovo LOQ, Intel Core i5, NVIDIA GeForce RTX"],
          ["/laptop.webp", "Lenovo Legion, Intel Core i9, NVIDIA GeForce RTX"],
        ].map(([src, text]) => (
          <figure key={src}>
            <div className="frame"><img src={src} alt={text} loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover rounded-[13px]" /></div>
            <figcaption className="text-sm text-zinc-500 mt-2">{text}</figcaption>
          </figure>
        ))}
      </div>
      <h2 className="text-2xl font-semibold mt-10 mb-4">Skills</h2>
      <ul className="flex flex-wrap gap-2">
        {profile.skills.map((s) => {
          const Icon = icons[s] ?? FaCode;
          return (
            <li key={s} className="lift pop flex items-center gap-x-2 border rounded-md px-3 py-1 dark:border-zinc-800 border-zinc-200">
              <Icon aria-hidden /> {s}
            </li>
          );
        })}
      </ul>
      {[["Education", education], ["Ambassador roles", ambassadors], ["Organizations", organizations]].map(([title, list]) => (
        <div key={title as string}>
          <h2 className="text-2xl font-semibold mt-10 mb-4">{title as string}</h2>
          {(list as typeof education).map((e) => (
            <p key={e.role + e.place} className="mb-3">
              <span className="font-semibold">{e.role}</span>, {e.place}
              <span className="block text-sm text-zinc-500">{e.period}</span>
            </p>
          ))}
        </div>
      ))}
      <h2 className="text-2xl font-semibold mt-10 mb-4">Certifications</h2>
      <ul className="list-disc pl-5 space-y-1">
        {certifications.map((c) => <li key={c}>{c}</li>)}
      </ul>
    </section>
  );
}
