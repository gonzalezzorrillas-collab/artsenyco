import Navbar from "./componente/Navbar";
import Hero from "./componente/Hero";
import Menu from "./componente/Menu";
import About from "./componente/About";
import Gallery from "./componente/Gallery";
import Contact from "./componente/Contact";

export default function App() {
  return (
    <div className="bg-black text-white">
      <Navbar />
      <Hero />
      <Menu />
      <Gallery />
      <About />
      <Contact />
    </div>
  );
}
