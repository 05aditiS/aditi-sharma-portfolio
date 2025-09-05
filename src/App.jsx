import styles from "./App.module.css";
import { About } from "./components/About/About";
import { Contact } from "./components/Contact/Contact";
import { Hero } from "./components/Hero/Hero";
import { Navbar } from "./components/navbar/Navbar";
import { Projects } from "./components/Projects/Projects";
import { TechStack } from "./components/Techstack/Techstack";
import { Certification } from "./components/Certification/Certification";

function App() {
  return (
    <div className={styles.App}>
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <Projects />
      <Certification />
      <Contact />
    </div>
  );
}

export default App;
