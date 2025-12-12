function Philosophy() {
  return (
    <section className="relative py-32 px-4 md:px-8 bg-gradient-to-b from-black via-gray-950 to-black">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl animate-pulse-slow delay-1000" />
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        <h2 className="text-5xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-violet-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent">
          Creativity Illuminated
        </h2>

        <div className="space-y-6 text-lg md:text-xl text-gray-300 leading-relaxed">
          <p>
            At Illuminated, we exist at the intersection of art, technology, and the subconscious.
            We are a collective of creators, builders, and sonic explorers united by one belief:
          </p>

          <p className="text-2xl md:text-3xl font-light text-white italic my-8">
            The most profound ideas emerge from darkness,
            <br />
            waiting to be illuminated.
          </p>

          <p>
            Through experimentation and fearless creativity, we craft experiences that challenge
            perception, tools that empower imagination, and soundscapes that transcend the ordinary.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Philosophy;
