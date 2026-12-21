import Image from "next/image";
import type { Project } from "@/content/projects";
import { settings } from "@/content/settings";
import { projectImage } from "@/lib/images";

const tones = {
  cobalt: "bg-cobalt text-white",
  ink: "bg-ink text-paper",
  stone: "bg-stone text-ink",
  charcoal: "bg-charcoal text-paper",
};

export function ProjectPreview({ project, wide = false }: { project: Project; wide?: boolean }) {
  const cover = projectImage(project.slug, "cover");

  const shape = wide ? "aspect-[4/3] md:aspect-[2/1]" : "aspect-[4/3]";

  if (cover) {
    return (
      <div className={`group relative overflow-hidden bg-stone ${shape}`}>
        <Image
          src={cover}
          alt={`${project.name} preview`}
          fill
          preload={wide}
          sizes={wide ? "(min-width: 1344px) 1248px, 100vw" : "(min-width: 1344px) 820px, (min-width: 768px) 66vw, 100vw"}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        
          
          {(project.slug === "futaid" ||
            project.slug === "yumrush" ||
            project.slug === "airbills" ||
            project.slug === "fitness-app") && (
            <span
              className={`pointer-events-none absolute left-8 top-8 z-10 font-display text-[clamp(3rem,8vw,6rem)] font-semibold leading-none tracking-tight ${
                project.slug === "futaid"
                  ? "text-[#2442D8]"
                  : project.slug === "airbills"
                  ? "text-[#FF6A00]"
                  : project.slug === "fitness-app"
                  ? "text-[#FF875A]"
                  : "text-[#252525]"
              }`}
            >
              {project.name}
            </span>
          )}
      </div>
    );
  }

  // Typographic cover used until a real image is added.
  return (
    <div className={`relative flex ${shape} flex-col justify-between overflow-hidden p-5 sm:p-8 ${tones[project.tone]}`}>
      <p
        aria-hidden="true"
        className="font-display text-[clamp(2.75rem,8vw,6.5rem)] font-medium leading-[0.9] tracking-[-0.04em]"
      >
        {project.name}
      </p>
      {settings.showPlaceholders && (
        <p className="max-w-[16rem] border border-dashed border-current px-3 py-2 text-sm">
          Image placeholder. Add cover.png to images/projects/{project.slug}
        </p>
      )}
    </div>
  );
}
