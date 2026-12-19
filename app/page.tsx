import Link from "next/link";
import { Fidelity } from "@/components/Fidelity";
import { ProjectPreview } from "@/components/ProjectPreview";
import { RoleList } from "@/components/RoleList";
import { SectionShell } from "@/components/SectionShell";
import { experience, leadership, skillGroups, volunteering } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { settings } from "@/content/settings";

export default function Home() {
  return (
    <>
      <section aria-labelledby="hero-title" className="wrap pb-8 pt-10 sm:pt-12">
        <h1
          id="hero-title"
          className="text-[clamp(2.6rem,min(11.4vw,16vh),9.25rem)] font-medium leading-[0.9] tracking-[-0.045em]"
        >
          <span className="block">Somtochukwu</span>
          <span className="block">Samuel Ojukwu</span>
        </h1>
        <div className="grid12 mt-8 gap-y-12 border-t border-ink pt-6">
          <div className="col-span-4 md:col-span-6 lg:col-span-7">
            <p className="font-display text-xl font-medium">{profile.title}</p>
            <p className="mt-6 max-w-xl text-2xl leading-snug sm:text-3xl">{profile.intro}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/#work" className="btn btn-solid">
                Explore my work
              </Link>
              <a href={profile.cv.path} download className="btn btn-line">
                Download CV
              </a>
            </div>
          </div>
          <div className="col-span-4 md:col-span-6 lg:col-span-5">
            <Fidelity />
          </div>
        </div>
      </section>

      <section id="work" aria-labelledby="work-title" className="wrap py-16 sm:py-24">
        <h2 id="work-title" className="h-section border-t border-ink pt-6">
          Selected projects
        </h2>
        <ul className="mt-12 space-y-16 sm:space-y-24">
          {projects.map((p, i) => (
            <li key={p.slug}>
              <Link href={`/work/${p.slug}`} className="group grid12 items-end gap-y-5">
                <div className={`col-span-4 md:col-span-8 ${i % 2 ? "md:order-2" : ""}`}>
                  <ProjectPreview project={p} />
                </div>
                <div className="col-span-4">
                  <h3 className="text-3xl font-medium tracking-tight">{p.name}</h3>
                  <p className="mt-1 font-medium">{p.kind}</p>
                  <p className="text-charcoal">{p.context}</p>
                  <p className="mt-4 max-w-md">{p.summary}</p>
                  <span className="mt-5 inline-block font-medium underline decoration-1 underline-offset-4 group-hover:text-cobalt group-hover:decoration-2">
                    Read the {p.name} case study
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <SectionShell id="about" title="About">
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
          {profile.about.map((paragraph, i) => (
            <p key={i} className={i === 0 ? "font-display text-2xl leading-snug sm:text-3xl" : ""}>
              {paragraph}
            </p>
          ))}
        </div>
      </SectionShell>

      <SectionShell id="experience" title="Experience">
        <h3 className="sr-only">Work</h3>
        <RoleList roles={experience} />
        <h3 className="mb-6 mt-14 text-lg text-charcoal">Leadership and community</h3>
        <RoleList roles={leadership} />
        {(volunteering.length > 0 || settings.showPlaceholders) && (
          <>
            <h3 className="mb-6 mt-14 text-lg text-charcoal">Volunteering</h3>
            {volunteering.length > 0 ? (
              <RoleList roles={volunteering} />
            ) : (
              <p className="todo">Volunteering to be added in content/experience.ts</p>
            )}
          </>
        )}
      </SectionShell>

      <SectionShell id="skills" title="Skills and tools">
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
          {skillGroups.map((g) => (
            <div key={g.name}>
              <h3 className="border-b border-ink pb-2 text-lg font-medium">{g.name}</h3>
              <ul>
                {g.skills.map((s) => (
                  <li key={s} className="border-b border-rule py-2.5">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </SectionShell>
    </>
  );
}
