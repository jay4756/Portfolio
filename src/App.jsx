
import Header from './components/Header';
import About from './components/About';
import Contact from './components/Contact';
import Projects from './components/Project';
import Skills from './components/Skill';
import Hero from './components/Hero';

function App() {
  return (
    <div className="app-shell">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App;
