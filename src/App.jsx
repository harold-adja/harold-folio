import { PreferencesProvider } from './context/Preferences';
import { useReveal } from './hooks/useReveal';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

function Page() {
  useReveal();
  return (
    <>
      <a className="skip" href="#about">Aller au contenu</a>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <PreferencesProvider>
      <Page />
    </PreferencesProvider>
  );
}
