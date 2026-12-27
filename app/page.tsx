import { Clients } from "@/components/Clients";
import { CopyTrading } from "@/components/CopyTrading";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Instruments } from "@/components/Instruments";
import { LiveMarket } from "@/components/LiveMarket";
import { News } from "@/components/News";
import { Plans } from "@/components/Plans";
import { Platform } from "@/components/Platform";
import { Sessions } from "@/components/Sessions";
import { Steps } from "@/components/Steps";
import { Why } from "@/components/Why";

export default function Home() {
  return (
    <main id="top">
      <Hero />
      <Platform />
      <Experience />
      <Sessions />
      <LiveMarket />
      <Instruments />
      <Why />
      <CopyTrading />
      <Plans />
      <News />
      <Clients />
      <Steps />
    </main>
  );
}
