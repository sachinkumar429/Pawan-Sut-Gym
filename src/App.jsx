import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WhyUs from './components/WhyUs';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Plans from './components/Plans';
import BMICalculator from './components/BMICalculator';
import Timeline from './components/Timeline';
import Trainers from './components/Trainers';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhyUs />
        <Services />
        <Gallery />
        <Timeline />
        <Testimonials />
        <Plans />
        <BMICalculator />
        <Trainers />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
