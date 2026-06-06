import { About } from './components/About';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { FeatureSections } from './components/FeatureSections';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Nav } from './components/Nav';
import { StoryCard } from './components/StoryCard';

export default function App() {
  return (
    <div className="min-h-screen bg-fog">
      <Nav />
      <main>
        <Hero />
        <FeatureSections />
        <About />
        <StoryCard />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
