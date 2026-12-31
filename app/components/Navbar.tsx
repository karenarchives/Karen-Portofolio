"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaHome, FaUser, FaCode, FaAward, FaPen, FaCamera } from "react-icons/fa";
import Theme from "./Theme";
import { profile } from "@/lib/data";

const links = [
  { href: "/", label: "Home", Icon: FaHome },
  { href: "/about", label: "About", Icon: FaUser },
  { href: "/projects", label: "Projects", Icon: FaCode },
  { href: "/certificates", label: "Certificates", Icon: FaAward },
  { href: "/blog", label: "Blog", Icon: FaPen },
  { href: "/photos", label: "Photos", Icon: FaCamera },
];

export default function Navbar() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-30 py-4 md:px-16 px-4 border-b dark:border-zinc-800 border-zinc-200 dark:bg-zinc-900/95 bg-white/95">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-x-2 font-incognito font-semibold text-xl" aria-label={profile.name}>
          <img src="/logo.svg" width={36} height={36} alt="" />
          <span className="hidden sm:inline">Karen</span>
        </Link>
        <nav className="flex items-center gap-x-1 font-incognito">
          {links.map(({ href, label, Icon }) => {
            const active = href === "/" ? path === "/" : path.startsWith(href);
            return (
              <Link key={href} href={href} aria-current={active ? "page" : undefined}
                className={`pop flex items-center gap-x-2 rounded-md px-2 lg:px-3 py-2 ${active ? "bg-zinc-100 dark:bg-zinc-800 text-tertiary-color dark:text-primary-color" : "hover:bg-zinc-100 dark:hover:bg-zinc-800"}`}>
                <Icon aria-hidden />
                <span className="sr-only md:not-sr-only">{label}</span>
              </Link>
            );
          })}
          <Theme />
        </nav>
      </div>
    </header>
  );
}
