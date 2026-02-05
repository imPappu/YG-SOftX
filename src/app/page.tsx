import { Hero } from "@/components/sections/Hero";
import { TechStack } from "@/components/sections/TechStack";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Portfolio } from "@/components/sections/Portfolio";
import { WhyUs } from "@/components/sections/WhyUs";
import { ChatBotDemo } from "@/components/sections/ChatBotDemo";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <TechStack />
      <About />
      <Services />
      <Portfolio />
      <WhyUs />
      <ChatBotDemo />
      <Contact />
    </div>
  );
}
