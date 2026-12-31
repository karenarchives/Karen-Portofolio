import fs from "node:fs";
import path from "node:path";

export default function Photos() {
  // Semua gambar di public/photos tampil otomatis
  const photos = fs
    .readdirSync(path.join(process.cwd(), "public/photos"))
    .filter((f) => /\.(jpe?g|png|webp|gif)$/i.test(f))
    .sort();

  return (
    <section>
      <h1 className="text-3xl sm:text-5xl font-semibold mb-8">Photos</h1>
      {photos.length === 0 ? (
        <p className="text-zinc-500">No photos yet.</p>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
          {photos.map((f) => (
            <img key={f} src={`/photos/${encodeURIComponent(f)}`} alt={f.replace(/\.\w+$/, "").replace(/[-_]/g, " ")} loading="lazy" className="lift w-full rounded-lg mb-4 framed" decoding="async" />
          ))}
        </div>
      )}
    </section>
  );
}
