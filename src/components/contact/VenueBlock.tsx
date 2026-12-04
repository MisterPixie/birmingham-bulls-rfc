import { venue } from "@/content/contact";
import { ExternalTextLink } from "@/components/ui/ExternalTextLink";

export function VenueBlock() {
  return (
    <div className="border border-[var(--bulls-blue)]/15 bg-white/80 p-6 sm:p-8">
      <p className="font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.16em] text-[var(--bulls-red)]">
        {venue.role}
      </p>
      <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl uppercase tracking-[0.04em] text-[var(--bulls-blue)] sm:text-4xl">
        {venue.name}
      </h2>
      <p className="mt-4 text-[var(--bulls-muted)]">
        {venue.street}
        <br />
        {venue.locality}
        <br />
        {venue.postcode}
      </p>
      <p className="mt-6">
        <ExternalTextLink href={venue.mapsUrl}>Open in Maps</ExternalTextLink>
      </p>
    </div>
  );
}
