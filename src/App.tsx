import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Divisions from './components/Divisions';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Hero />
      <Philosophy />
      <Divisions />
      <Footer />
    </div>
  );
}

export default App;
