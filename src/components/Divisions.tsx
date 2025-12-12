import { Gamepad2, Code2, Music } from 'lucide-react';
import DivisionCard from './DivisionCard';

function Divisions() {
  return (
    <section className="relative py-32 px-4 md:px-8 bg-black">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-20 text-gray-100">
          Our Divisions
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <DivisionCard
            icon={<Gamepad2 className="w-12 h-12" />}
            title="Entertainment"
            description="We craft immersive games and interactive experiences that blend storytelling with innovation. From surreal narratives to experimental gameplay, we push the boundaries of digital entertainment."
            accentColor="violet"
            gradient="from-violet-600/20 to-purple-600/20"
            glowColor="violet-500"
          />

          <DivisionCard
            icon={<Code2 className="w-12 h-12" />}
            title="Software"
            description="Building tools and applications that empower creators and explorers. Our experimental tech ventures into uncharted territories, transforming bold ideas into functional realities."
            accentColor="cyan"
            gradient="from-cyan-600/20 to-blue-600/20"
            glowColor="cyan-500"
          />

          <DivisionCard
            icon={<Music className="w-12 h-12" />}
            title="Music"
            description="Dark ambient soundscapes, electronic textures, and experimental compositions. We create sonic experiences that evoke emotion, atmosphere, and the spaces between silence and sound."
            accentColor="pink"
            gradient="from-pink-600/20 to-rose-600/20"
            glowColor="pink-500"
          />
        </div>
      </div>
    </section>
  );
}

export default Divisions;
