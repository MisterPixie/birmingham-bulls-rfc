import { emails, registeredAddress, socialLinks } from "@/content/contact";
import { sponsor } from "@/content/club";
import { ExternalTextLink } from "@/components/ui/ExternalTextLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ContactChannels() {
  return (
    <div className="space-y-10">
      <SectionHeading
        eyebrow="Contact"
        title="Say hello"
        description={`After training you’ll find us at ${sponsor.name}. Email is the best way to reach the club.`}
      />

      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <h3 className="font-[family-name:var(--font-display)] text-xl uppercase tracking-[0.08em] text-[var(--bulls-blue)]">
            Email
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              General:{" "}
              <ExternalTextLink href={`mailto:${emails.hello}`}>
                {emails.hello}
              </ExternalTextLink>
            </li>
            <li>
              Joining:{" "}
              <ExternalTextLink href={`mailto:${emails.join}`}>
                {emails.join}
              </ExternalTextLink>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-[family-name:var(--font-display)] text-xl uppercase tracking-[0.08em] text-[var(--bulls-blue)]">
            Registered address
          </h3>
          <p className="mt-3 text-sm text-[var(--bulls-muted)]">
            {registeredAddress.line1}
            <br />
            {registeredAddress.line2}
            <br />
            {registeredAddress.locality}, {registeredAddress.postcode}
          </p>
        </div>
      </div>

      <div>
        <h3 className="font-[family-name:var(--font-display)] text-xl uppercase tracking-[0.08em] text-[var(--bulls-blue)]">
          Socials
        </h3>
        <ul className="mt-3 flex flex-wrap gap-4 text-sm">
          {socialLinks.map((social) => (
            <li key={social.id}>
              <ExternalTextLink href={social.href}>
                {social.label}
              </ExternalTextLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
