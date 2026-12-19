import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectPreview } from "@/components/ProjectPreview";
import { projects } from "@/content/projects";
import { settings } from "@/content/settings";
import { projectImage, projectImageList } from "@/lib/images";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const title = `${project.name}: ${project.kind}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { title, description: project.summary, url: `/work/${slug}`, images: ["/opengraph-image"] },
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const screens = projectImageList(slug, "screen");
  const galleries = (project.galleries ?? []).map((gallery) => ({
    ...gallery,
    images: projectImageList(slug, gallery.prefix),
  }));
  const sections = project.sections.filter((s) => s.body || settings.showPlaceholders);

  return (
    <article>
      <header className="wrap pt-8">
        <Link href="/#work" className="link inline-block py-2">
          Back to all projects
        </Link>
        <h1 className="mt-8 text-[clamp(3rem,11vw,8rem)] font-medium leading-[0.92] tracking-[-0.045em]">
          {project.name}
        </h1>
        <div className="grid12 mt-8 gap-y-6 border-t border-ink pt-6">
          <dl className="col-span-4 space-y-4">
            <div>
              <dt className="text-sm text-charcoal">Product</dt>
              <dd className="font-medium">{project.kind}</dd>
            </div>
            <div>
              <dt className="text-sm text-charcoal">Context</dt>
              <dd className="font-medium">{project.context}</dd>
            </div>
          </dl>
          <div className="col-span-4 md:col-span-8">
            <p className="max-w-2xl font-display text-2xl leading-snug sm:text-3xl">{project.summary}</p>
            {project.prototypeUrl ? (
              <a href={project.prototypeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid mt-8">
                Open the prototype
              </a>
            ) : (
              settings.showPlaceholders && <p className="todo mt-8 max-w-md">Prototype link to be added</p>
            )}
          </div>
        </div>
      </header>

      <div className="wrap mt-12">
        <ProjectPreview project={project} wide />
      </div>

      {(project.features.length > 0 || project.process.length > 0) && (
        <div className="wrap mt-16">
          <div className="grid12 gap-y-10 border-t border-ink pt-6">
            {project.features.length > 0 && (
              <section className="col-span-4 md:col-span-6">
                <h2 className="text-2xl font-medium">What it covers</h2>
                <ul className="mt-4">
                  {project.features.map((f) => (
                    <li key={f} className="border-b border-rule py-2.5">
                      {f}
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {project.process.length > 0 && (
              <section className="col-span-4 md:col-span-6">
                <h2 className="text-2xl font-medium">Design work</h2>
                <ul className="mt-4">
                  {project.process.map((step) => (
                    <li key={step} className="border-b border-rule py-2.5">
                      {step}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      )}

      {sections.length > 0 && (
        <div className="wrap mt-20">
          {sections.map((s) => (
            <section key={s.heading} className="grid12 gap-y-3 border-t border-rule py-8">
              <h2 className="col-span-4 text-2xl font-medium">{s.heading}</h2>
              <div className="col-span-4 max-w-2xl md:col-span-8">
                {s.body ? (
                  <p className="whitespace-pre-line text-lg leading-relaxed">{s.body}</p>
                ) : (
                  <p className="todo">To be written: {s.prompt}</p>
                )}
              </div>
            </section>
          ))}
        </div>
      )}

      {galleries.map((gallery) => (
        <section key={gallery.prefix} className="wrap mt-16" aria-labelledby={`${gallery.prefix}-title`}>
          <div className="border-t border-ink pt-6">
            <h2 id={`${gallery.prefix}-title`} className="text-2xl font-medium">{gallery.title}</h2>
            <p className="mt-2 max-w-2xl text-charcoal">{gallery.description}</p>
          </div>
          {gallery.images.length > 0 ? (
            <ul className={`mt-6 grid gap-5 ${
                gallery.prefix === "ia"
                  ? "max-w-6xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                  : "max-w-5xl grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
                }`}>
              {gallery.images.map((src, i) => (
                <li key={src}>
                  <a href={src} target="_blank" rel="noopener noreferrer" className="group block">
                    <div className="relative overflow-hidden rounded-xl">
                      <img
                        src={src}
                        alt={`${project.name} ${gallery.title.toLowerCase()} ${i + 1}`}
                        className="block h-auto w-full transition-transform duration-300 group-hover:scale-[1.02]"
                        loading="lazy"
                      />

                      <span className="absolute bottom-3 right-3 rounded-full bg-[#252B36]/90 px-3 py-1.5 text-xs font-medium text-white opacity-90 shadow-md backdrop-blur-sm transition-all duration-200 group-hover:bg-[#252B36] group-hover:opacity-100">
                        View ↗
                      </span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          ) : settings.showPlaceholders ? (
            <p className="todo mt-6 max-w-2xl">Add {gallery.prefix}-1.png, {gallery.prefix}-2.png, and so on to public/images/projects/{project.slug}/. The gallery will display every numbered image automatically.</p>
          ) : null}
        </section>
      ))}

      {(screens.length > 0 || settings.showPlaceholders) && (
        <section className="wrap mt-16" aria-labelledby="screens-title">
          <div className="border-t border-ink pt-6">
            <h2 id="screens-title" className="text-2xl font-medium">Final UI screens</h2>
            <p className="mt-2 max-w-2xl text-charcoal">Selected screens from the completed high-fidelity interface and interactive prototype.</p>
          </div>
          <ul className="mt-6 grid max-w-6xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 md:gap-6">
            {screens.length > 0
              ? screens.map((src, i) => (
                  <li key={src}>
                    <a href={src} target="_blank" rel="noopener noreferrer" className="group relative block">
                     <div className="relative overflow-hidden rounded-2xl border-2 border-[#D1D3D6] bg-[#E5E6E8] p-2 shadow-md transition-all duration-300 group-hover:border-[#AEB2B8] group-hover:shadow-lg">
                        <img
                          src={src}
                          alt={`${project.name} final interface screen ${i + 1}`}
                          className="block h-auto w-full rounded-xl border border-[#D5D7DA] transition-transform duration-300 group-hover:scale-[1.01]"
                          loading="lazy"
                        />

                        <span className="absolute bottom-4 right-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-[#252B36] shadow-md backdrop-blur-sm transition-all duration-200 group-hover:bg-[#252B36] group-hover:text-white">
                          View ↗
                        </span>
                      </div>
                    </a>
                  </li>
                ))
              : [1, 2, 3].map((n) => (
                  <li key={n} className="flex aspect-[9/19] items-center justify-center bg-stone p-4">
                    <p className="text-center text-sm text-charcoal">Placeholder for screen-{n}.png</p>
                  </li>
                ))}
          </ul>
        </section>
      )}

      <nav aria-label="Next project" className="wrap py-20">
        <Link href={`/work/${next.slug}`} className="group block border-t border-ink pt-6">
          <span className="text-charcoal">Next project</span>
          <span className="mt-1 block font-display text-4xl font-medium tracking-tight group-hover:text-cobalt sm:text-6xl">
            {next.name}
          </span>
        </Link>
      </nav>
    </article>
  );
}
