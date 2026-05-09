import HeroSection from '../components/sections/HeroSection';
import IntroSection from '../components/sections/IntroSection';
import CategorySection from '../components/sections/CategorySection';
import FeaturesSection from '../components/sections/FeaturesSection';
import WhatsAppCTA from '../components/sections/WhatsAppCTA';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <CategorySection />
      <FeaturesSection />
      <WhatsAppCTA />
      <Footer />
    </>
  );
}
