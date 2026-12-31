import { certificateGroups } from "@/lib/certificates";

export default function Certificates() {
  return (
    <section>
      <h1 className="text-3xl sm:text-5xl font-semibold mb-8">Certificates</h1>
      {certificateGroups.map((g) => (
        <details key={g.group} open={g.group !== "MySkill lessons"} className="mb-10">
          <summary className="cursor-pointer text-2xl font-semibold mb-4">{g.group} ({g.items.length})</summary>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {g.items.map((c) => (
              <a key={c.src} href={c.src} target="_blank" rel="noreferrer">
                <img src={c.src} alt={c.title} loading="lazy" className="lift w-full aspect-[4/3] object-contain rounded-lg framed" decoding="async" />
                <span className="block text-sm mt-2">{c.title}</span>
              </a>
            ))}
          </div>
        </details>
      ))}
    </section>
  );
}
