import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { Offer } from '@/components/offer';
import { BeforeAfter } from '@/components/before-after';
import { Gallery } from '@/components/gallery';
import { Revize } from '@/components/revize';
import { About } from '@/components/about';
import { Contact } from '@/components/contact';
import { Footer } from '@/components/footer';
import { CallBar } from '@/components/call-bar';

export default function Page() {
  return (
    <>
      <Header />
      <main id="obsah">
        <Hero />
        <Offer />
        <BeforeAfter />
        <Gallery />
        <Revize />
        <About />
        <Contact />
      </main>
      <Footer />
      <CallBar />
    </>
  );
}
