import Link from "next/link";
import { FaBriefcase, FaGithub, FaCode, FaMapMarkerAlt } from "react-icons/fa";
import { Typing, CountUp } from "./components/Motion";
import Terminal from "./components/Terminal";
import { getProjects } from "@/lib/github";
import { Slide } from "./animation/Slide";
import { Socials, ProjectGrid } from "./components/Parts";
import { profile, experiences, projects } from "@/lib/data";
import { certificateGroups } from "@/lib/certificates";

const stats = [
  { value: projects.length, label: "Projects", href: "/projects" },
  { value: certificateGroups.reduce((n, g) => n + g.items.length, 0), label: "Certificates", href: "/certificates" },
  { value: certificateGroups.find((g) => g.group === "Awards")?.items.length ?? 0, label: "Awards", href: "/certificates" },
];

function Heading({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-x-3 text-2xl sm:text-3xl font-semibold mb-8">
      <Icon aria-hidden className="text-tertiary-color dark:text-primary-color" />
      {children}
    </h2>
  );
}

export default async function Home() {
  stats[0].value = (await getProjects()).length;
  return (
    <>
      <section className="grid lg:grid-cols-[1fr_340px] gap-12 items-center">
        <div>
          <Slide>
            <p className="flex items-center gap-x-2 text-sm text-zinc-500 mb-5">
              <FaMapMarkerAlt aria-hidden /> Bandung, Indonesia. Open to work.
            </p>
            <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight leading-tight mb-6 name">{profile.name}</h1>
            <p className="text-xl sm:text-2xl font-incognito mb-4"><Typing /></p>
            <p className="max-w-xl leading-relaxed dark:text-zinc-400 text-zinc-600">{profile.bio}</p>
          </Slide>
          <Slide delay={0.1}>
            <Socials />
          </Slide>
        </div>
        <Slide delay={0.15}>
          <img src="/karen.webp" alt={profile.name} width={340} height={453} className="float framed w-full max-w-[340px] mx-auto rounded-3xl shadow-[14px_14px_0_0_rgba(51,224,146,0.35)]" />
        </Slide>
      </section>

      <Terminal />

      <img src="/banner-sentry.svg" alt="Banner profil GitHub Karen Agus Welas" className="w-full mt-10 rounded-xl" />

      <ul className="grid grid-cols-3 mt-16 border-y dark:border-zinc-800 border-zinc-200 divide-x dark:divide-zinc-800 divide-zinc-200">
        {stats.map((s) => (
          <li key={s.label}>
            <Link href={s.href} className="block text-center py-6 hover:text-tertiary-color dark:hover:text-primary-color">
              <span className="block font-incognito font-semibold text-3xl sm:text-4xl"><CountUp to={s.value} /></span>
              <span className="text-sm text-zinc-500">{s.label}</span>
            </Link>
          </li>
        ))}
      </ul>

      <section className="mt-24">
        <Heading icon={FaCode}>Featured projects</Heading>
        <ProjectGrid limit={3} />
        <Link href="/projects" className="inline-block mt-6 text-sm underline">See all projects</Link>
      </section>

      <section className="mt-24">
        <Heading icon={FaBriefcase}>Experience</Heading>
        <ol className="border-l-2 dark:border-zinc-800 border-zinc-200 max-w-3xl">
          {experiences.map((e) => (
            <li key={e.role + e.place} className="relative pl-6 pb-8 last:pb-0">
              <span className="absolute -left-[7px] top-2 w-3 h-3 rounded-full bg-tertiary-color dark:bg-primary-color" />
              <Slide>
                <h3 className="text-lg font-semibold">{e.role}</h3>
                <p className="text-sm text-zinc-500">{e.place}, {e.period}</p>
                {e.desc && <p className="mt-2 dark:text-zinc-400 text-zinc-600">{e.desc}</p>}
              </Slide>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-24">
        <Heading icon={FaGithub}>Contributions</Heading>
        <img src="/snake.svg" alt="Snake animation of Karen's GitHub contributions" loading="lazy" className="w-full" />
        <details className="mt-6">
          <summary className="cursor-pointer text-sm underline">Show Pacman version</summary>
          <img src="/pacman.svg" alt="Pacman animation of Karen's GitHub contributions" loading="lazy" className="w-full mt-4 rounded-lg" />
        </details>
      </section>
    </>
  );
}
