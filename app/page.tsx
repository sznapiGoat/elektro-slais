import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { About } from '@/components/about';
import { BeforeAfter } from '@/components/before-after';
import { Services } from '@/components/services';
import { Revize } from '@/components/revize';
import { Process } from '@/components/process';
import { Gallery } from '@/components/gallery';
import { Pricing } from '@/components/pricing';
import { Contact } from '@/components/contact';
import { Footer } from '@/components/footer';
import { CallBar } from '@/components/call-bar';

export default function Page() {
  return (
    <>
      <Header />
      <main id="obsah">
        <Hero />
        <About />
        <BeforeAfter />
        <Services />
        <Pricing />
        <Revize />
        <Process />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <CallBar />
    </>
  );
}
