import Navbar from "@/components/layout/Navbar";
import Preloader from "@/components/layout/Preloader";

import Hero from "@/components/sections/Hero";
import BrandStory from "@/components/sections/BrandStory";
import Benefits from "@/components/sections/Benefits";
import ProductCollection from "@/components/sections/ProductCollection";
import BrandExperience from "@/components/sections/BrandExperience";
import FinalCTA from "@/components/sections/FinalCTA";
import SocialProof from "@/components/sections/SocialProof";

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />

      <main id="main-content">
        <Hero />
        <BrandStory />
        <Benefits />
        <ProductCollection />
        <SocialProof />
        <BrandExperience />
        <FinalCTA />
      </main>
    </>
  );
}