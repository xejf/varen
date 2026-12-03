import { Hero } from "@/components/home/Hero";
import { CollectionSection } from "@/components/home/CollectionSection";
import { ArtOfScent } from "@/components/home/ArtOfScent";
import { Discovery } from "@/components/home/Discovery";
import { Ritual } from "@/components/home/Ritual";
import { BundlesSection } from "@/components/home/BundlesSection";
import { Manifesto } from "@/components/home/Manifesto";
import { Newsletter } from "@/components/home/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <CollectionSection />
      <ArtOfScent />
      <Discovery />
      <Ritual />
      <BundlesSection />
      <Manifesto />
      <Newsletter />
    </>
  );
}
