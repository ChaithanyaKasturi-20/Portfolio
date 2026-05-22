import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CurrentlyLearning from './components/CurrentlyLearning';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import ThemeToggle from './components/ThemeToggle';
import ScrollToTop from './components/ScrollToTop';
import Footer from './components/Footer';
import portfolioData from './data/portfolio';

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Navbar />
      
      {/* Main Content */}
      <main className="pt-16">
        <section id="home">
          <Hero data={portfolioData} />
        </section>

        <CurrentlyLearning data={portfolioData} />

        <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-slate-800">
          <About data={portfolioData} />
        </section>

        <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
          <Skills data={portfolioData} />
        </section>

        <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-slate-800">
          <Projects data={portfolioData} />
        </section>

        <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
          <Education data={portfolioData} />
        </section>

        <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-slate-800">
          <Contact data={portfolioData} />
        </section>
      </main>

      <Footer data={portfolioData} />
      <ScrollToTop />
    </div>
  );
}

export default App;
