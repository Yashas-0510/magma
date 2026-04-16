import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Facilities from "@/components/sections/Facilities";
import Community from "@/components/sections/Community";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <main className="flex flex-col w-full bg-primary overflow-x-hidden pt-12">
      <Hero />
      <About />
      <Facilities />
      <Community />
      <CTA />
    </main>
  );
}
