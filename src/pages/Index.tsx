import { MotionConfig } from 'framer-motion';
import { Header } from '@/components/Layout/Header';
import { Hero } from '@/components/Hero';
import { Projects } from '@/components/Projects';
import { MoreWork } from '@/components/MoreWork';
import { HowIWork } from '@/components/HowIWork';
import { Experience } from '@/components/Experience';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Layout/Footer';

const Index = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen">
        <Header />

        <main>
          <Hero />
          <Projects />
          <MoreWork />
          <HowIWork />
          <Experience />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
};

export default Index;
