import Hero from "./Components/Hero";
import Navbar from "./Components/Navbar";
import Skills from "./Components/Skills";
import Welcome from "./Components/Welcome";
import Contact from "./Components/Contact";
import About from "./Components/About";

function App() {
  return (
    <>
      <Welcome />
      <Navbar />
      <Hero />
      <About/>
      <Skills/>
      <Contact/>
    </>
  );
}

export default App;
