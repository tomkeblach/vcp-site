import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Kontakt } from "./components/Kontakt";
import { Mitmachen } from "./components/Mitmachen";
import { Nav } from "./components/Nav";
import { Pfadfinden } from "./components/Pfadfinden";
import { Stamm } from "./components/Stamm";
import { Vertrauen } from "./components/Vertrauen";

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Pfadfinden />
        <Stamm />
        <Mitmachen />
        <Vertrauen />
        <Kontakt />
      </main>
      <Footer />
    </>
  );
}
