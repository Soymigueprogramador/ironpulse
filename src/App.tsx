import { MotionConfig } from "framer-motion";
import Header from "./components/layout/Header";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Service";
import Plans from "./components/sections/Plans";
import Trainers from "./components/sections/Trainers";
import Testimonials from "./components/sections/Testimonials";
import Schedule from "./components/sections/Schedule";
import Footer from "./components/layout/Footer";
import Stats from "./components/sections/Stats";
import About from "./components/sections/About";
import Location from "./components/sections/Location";
import Contact from "./components/sections/Contact";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <>
        <Header />

        <main>
          <Hero />
          <Stats />
          <About />
          <Services />
          <Plans />
          <Trainers />
          <Testimonials />
          <Schedule />
          <Location />
          <Contact />
        </main>

        <Footer />
      </>
    </MotionConfig>
  );
}

export default App;