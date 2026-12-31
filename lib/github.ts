import { projects } from "./data";

const USER = "karenarchives";
const SKIP = [USER]; // nama repo yang tidak ingin ditampilkan (huruf kecil)

type Repo = {
  name: string; html_url: string; description: string | null; language: string | null;
  homepage: string | null; fork: boolean; archived: boolean; created_at: string;
};

const clean = (u: string) => u.toLowerCase().replace(/(\.git)?\/*$/, "");

// Project dari data.ts + repo publik baru di GitHub (dicek ulang tiap 10 menit)
export async function getProjects() {
  try {
    const res = await fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=created`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 600 },
    });
    if (!res.ok) throw new Error(`GitHub ${res.status}`);
    const repos: Repo[] = await res.json();
    const listed = new Set(projects.map((p) => clean(p.repo)));
    const fresh = repos
      .filter((r) => !r.fork && !r.archived && !SKIP.includes(r.name.toLowerCase()) && !listed.has(clean(r.html_url)))
      .sort((a, b) => b.created_at.localeCompare(a.created_at))
      .map((r) => ({
        title: r.name.replace(/[-_]+/g, " "),
        tech: r.language ?? "",
        desc: r.description ?? "",
        repo: r.html_url,
        url: r.homepage ?? "",
      }));
    return [...fresh, ...projects];
  } catch (e) {
    console.warn("Gagal mengambil repo GitHub:", e);
    return projects;
  }
}
