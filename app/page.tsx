import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { About } from '@/components/about';
import { Band } from '@/components/band';
import { Services } from '@/components/services';
import { Revize } from '@/components/revize';
import { Process } from '@/components/process';
import { Gallery } from '@/components/gallery';
import { Pricing } from '@/components/pricing';
import { Contact } from '@/components/contact';
import { Footer } from '@/components/footer';

export default function Page() {
  return (
    <>
      <Header />
      <main id="obsah">
        <Hero />
        <About />
        <Band />
        <Services />
        <Revize />
        <Process />
        <Gallery />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
