import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { ProductShowcase } from "./components/ProductShowcase";
import { Values } from "./components/Values";
import { Newsletter } from "./components/Newsletter";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <About />
      <ProductShowcase />
      <Values />
      <Newsletter />
      <Footer />
    </div>
  );
}
