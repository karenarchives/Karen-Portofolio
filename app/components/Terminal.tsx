"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { profile } from "@/lib/data";

const pages = ["about", "projects", "certificates", "photos", "blog"];
const intro = "whoami";

export default function Terminal() {
  const router = useRouter();
  const [typed, setTyped] = useState("");
  const [log, setLog] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      setTyped(intro.slice(0, ++i));
      if (i === intro.length) {
        clearInterval(t);
        setLog([`$ ${intro}`, `${profile.name}, mahasiswa Informatika & web developer`, 'Ketik "help" lalu tekan Enter.']);
        setTyped("");
      }
    }, 140);
    return () => clearInterval(t);
  }, []);

  useEffect(() => { box.current?.scrollTo(0, box.current.scrollHeight); }, [log]);

  const run = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    setInput("");
    if (!cmd) return;
    if (cmd === "clear") return setLog([]);
    let out = `command not found: ${cmd}`;
    if (cmd === "help") out = `perintah: whoami, skills, ls, clear, ${pages.join(", ")}`;
    else if (cmd === "whoami") out = profile.name;
    else if (cmd === "skills") out = "HTML, CSS, JavaScript, Tailwind, PHP, Python, Java, MySQL, Git, Linux";
    else if (cmd === "ls") out = pages.join("  ");
    else if (pages.includes(cmd)) { out = `membuka /${cmd} ...`; router.push(`/${cmd}`); }
    setLog((l) => [...l, `$ ${cmd}`, out]);
  };

  return (
    <div className="mt-16 rounded-lg overflow-hidden border border-zinc-700 bg-zinc-950 text-zinc-200 font-mono text-sm">
      <p className="px-4 py-2 border-b border-zinc-800 text-zinc-400">karen@informatika: ~</p>
      <div ref={box} aria-live="polite" className="h-52 overflow-y-auto p-4 space-y-1">
        {log.map((line, i) => <p key={i} className={line.startsWith("$") ? "text-primary-color" : ""}>{line}</p>)}
        <form onSubmit={run} className="flex gap-2">
          <span className="text-primary-color">$</span>
          <input value={input || typed} onChange={(e) => { setTyped(""); setInput(e.target.value); }} aria-label="Perintah terminal"
            autoComplete="off" autoCapitalize="off" spellCheck={false} className="flex-1 min-w-0 bg-transparent caret-primary-color outline-none focus:border-b border-zinc-700" />
        </form>
      </div>
    </div>
  );
}
