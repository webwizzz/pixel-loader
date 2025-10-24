import Hero from './components/Hero';
import Projects from './components/Projects';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1a1a1a]">
      <Hero />
      <Projects />
    </div>
  );
}