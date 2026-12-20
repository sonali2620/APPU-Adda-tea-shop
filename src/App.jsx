import { MotionConfig } from 'framer-motion';
import { Route, Routes } from 'react-router-dom';
import About from './components/About';
import Contact from './components/Contact';
import FloatingCall from './components/FloatingCall';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Navbar from './components/Navbar';

function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <Menu />
        <About />
        <Contact />
      </main>
      <Footer />
      <FloatingCall />
    </MotionConfig>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
    </Routes>
  );
}
