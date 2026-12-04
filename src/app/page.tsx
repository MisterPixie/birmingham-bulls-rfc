import { HomeAbout } from "@/components/home/HomeAbout";
import { HomeHero } from "@/components/home/HomeHero";
import { SponsorStrip } from "@/components/home/SponsorStrip";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeAbout />
      <SponsorStrip />
    </>
  );
}
