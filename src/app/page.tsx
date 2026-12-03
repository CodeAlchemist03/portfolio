import Nav from '@/components/Nav';
import StructuredData from '@/components/StructuredData';
import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import Work from '@/components/Work';
import Experience from '@/components/Experience';
import Stack from '@/components/Stack';
import Writing from '@/components/Writing';
import Research from '@/components/Research';
import About from '@/components/About';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <>
      <StructuredData />
      <Hero />
      <main>
        <Intro />
        <Work />
        <Experience />
        <Stack />
        <Writing />
        <Research />
        <About />
      </main>
      <Contact />
      <Nav />
    </>
  );
}
