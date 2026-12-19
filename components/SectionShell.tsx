/** Swiss layout: heading in the first four columns, content in the other eight. */
export function SectionShell({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="wrap py-16 sm:py-24">
      <div className="grid12 gap-y-8 border-t border-ink pt-6">
        <h2 id={`${id}-title`} className="h-section col-span-4 md:col-span-4">
          {title}
        </h2>
        <div className="col-span-4 md:col-span-8">{children}</div>
      </div>
    </section>
  );
}
