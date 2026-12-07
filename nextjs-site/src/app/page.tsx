import Nav from '@/components/nav';
import Hero from '@/components/hero';
import ServicesTabs from '@/components/services-tabs';
import AgentDemo from '@/components/agent-demo';
import Process from '@/components/process';
import Projects from '@/components/projects';
import RoiCalculator from '@/components/roi-calculator';
import Faq from '@/components/faq';
import Contact from '@/components/contact';
import Footer from '@/components/footer';
import BackToTop from '@/components/back-to-top';
import ScrollProgress from '@/components/ui/scroll-progress';

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      {/* Condensed homepage (F23): one demo (agent demo; #automation aliased into it), one stack display
          (inside Process; #stack), ICM Assistant as a project card (#icm-assistant), receipts as badges
          on the project cards (#results aliased to Projects), and no proof bar (its tiles repeated Services).
          Old anchors still resolve. */}
      <main>
        <Hero />
        <ServicesTabs />
        <AgentDemo />
        <Process />
        <Projects />
        <RoiCalculator />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
