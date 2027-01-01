import { LocalTime } from "@/components/layout/local-time";
import { Pane } from "@/components/ui/pane";
import { site } from "@/content/site";

const links = [
  { label: "GitHub", href: site.social.github },
  { label: "LinkedIn", href: site.social.linkedin },
  { label: "X", href: site.social.x },
  { label: "Blog", href: site.social.blog },
  { label: "Resume", href: site.resumeUrl },
];

const rowClass = "grid gap-1 px-4 py-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6";
const linkClass = "inline-flex min-h-11 items-center font-semibold underline underline-offset-4";

export function ContactDetails() {
  return (
    <Pane title="~/contact">
      <dl className="divide-y-2 divide-rule">
        <div className={rowClass}>
          <dt className="text-muted-foreground sm:leading-11">Email</dt>
          <dd className="wrap-anywhere">
            <a href={`mailto:${site.email}`} className={linkClass}>
              {site.email}
            </a>
          </dd>
        </div>
        <div className={rowClass}>
          <dt className="text-muted-foreground">Location</dt>
          <dd>{site.location}</dd>
        </div>
        <div className={rowClass}>
          <dt className="text-muted-foreground">Time zone</dt>
          <dd>
            India Standard Time, UTC+5:30. It is <LocalTime /> here now.
          </dd>
        </div>
        <div className={rowClass}>
          <dt className="text-muted-foreground sm:leading-11">Elsewhere</dt>
          <dd>
            <ul className="flex flex-wrap gap-x-6">
              {links.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="me noopener noreferrer" className={linkClass}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
    </Pane>
  );
}
