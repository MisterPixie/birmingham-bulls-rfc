import type { Metadata } from "next";
import { ContactChannels } from "@/components/contact/ContactChannels";
import { JoinSummary } from "@/components/contact/JoinSummary";
import { VenueBlock } from "@/components/contact/VenueBlock";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Contact / Join",
  description:
    "Find Birmingham Bulls RFC at Erdington RFC / Spring Lane, get in touch, and join via Pitchero signup.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Find us · Join us"
        title="Contact / Join"
        description="Train at Erdington RFC on Spring Lane, socialise at The Village Inn, and register on Pitchero when you are ready to join."
      />
      <section className="mx-auto grid max-w-6xl gap-14 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:px-8">
        <JoinSummary />
        <div className="space-y-8">
          <VenueBlock />
          <ContactChannels />
        </div>
      </section>
    </>
  );
}
