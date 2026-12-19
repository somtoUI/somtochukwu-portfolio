import fs from "node:fs";
import path from "node:path";

const EXTENSIONS = ["webp", "png", "jpg", "jpeg"];

/** Returns the public URL of /public/images/projects/<slug>/<name>.<ext>, if it exists. Server only. */
export function projectImage(slug: string, name: string): string | null {
  for (const ext of EXTENSIONS) {
    const url = `/images/projects/${slug}/${name}.${ext}`;
    if (fs.existsSync(path.join(process.cwd(), "public", url))) return url;
  }
  return null;
}

/** Finds every numbered image matching a prefix, e.g. screen-1, screen-2 ... screen-12. */
export function projectImageList(slug: string, prefix: string): string[] {
  const directory = path.join(process.cwd(), "public", "images", "projects", slug);
  if (!fs.existsSync(directory)) return [];

  return fs
    .readdirSync(directory)
    .filter((file) => {
      const match = file.match(new RegExp(`^${prefix}-(\\d+)\\.(webp|png|jpg|jpeg)$`, "i"));
      return Boolean(match);
    })
    .sort((a, b) => {
      const numberA = Number(a.match(/-(\d+)\./)?.[1] ?? 0);
      const numberB = Number(b.match(/-(\d+)\./)?.[1] ?? 0);
      return numberA - numberB;
    })
    .map((file) => `/images/projects/${slug}/${file}`);
}
