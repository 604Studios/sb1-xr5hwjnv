function Footer() {
  return (
    <footer className="relative py-16 px-4 md:px-8 bg-gradient-to-b from-black to-gray-950">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-violet-500 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-3 glow-text-subtle">
            ILLUMINATED
          </h2>
          <p className="text-gray-500 text-sm tracking-widest">
            WHERE IDEAS AWAKEN
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-400 mb-12">
          <a href="#entertainment" className="hover:text-violet-400 transition-colors duration-300">
            Entertainment
          </a>
          <a href="#software" className="hover:text-cyan-400 transition-colors duration-300">
            Software
          </a>
          <a href="#music" className="hover:text-pink-400 transition-colors duration-300">
            Music
          </a>
          <a href="#about" className="hover:text-gray-200 transition-colors duration-300">
            About
          </a>
          <a href="#contact" className="hover:text-gray-200 transition-colors duration-300">
            Contact
          </a>
        </div>

        <div className="text-center text-gray-600 text-sm">
          <p>&copy; {new Date().getFullYear()} Illuminated. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
