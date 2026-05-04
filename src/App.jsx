import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import USPBanner from './components/USPBanner';
import ProductCatalog from './components/ProductCatalog';
import WhyUs from './components/WhyUs';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <USPBanner />
        <ProductCatalog />
        <WhyUs />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

export default App;
