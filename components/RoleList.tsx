import type { Role } from "@/content/experience";
import { settings } from "@/content/settings";

export function RoleList({ roles }: { roles: Role[] }) {
  return (
    <ul>
      {roles.map((r) => (
        <li key={r.role + r.organisation} className="grid gap-1 border-b border-rule py-5 first:pt-0 sm:grid-cols-[1fr_9rem] sm:gap-6">
          <div>
            <h4 className="font-display text-xl font-medium">{r.role}</h4>
            <p className="text-charcoal">{r.organisation}</p>
            {r.description && <p className="mt-2 max-w-prose">{r.description}</p>}
          </div>
          {(r.dates || settings.showPlaceholders) && (
            <p className="text-sm text-charcoal sm:text-right">{r.dates || "Dates to be added"}</p>
          )}
        </li>
      ))}
    </ul>
  );
}
