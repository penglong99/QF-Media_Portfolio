import SEO from '@/components/ui/SEO';
import Hero from '@/components/sections/Hero';
import AboutPreview from '@/components/sections/AboutPreview';
import ServicesPreview from '@/components/sections/ServicesPreview';
import PortfolioPreview from '@/components/sections/PortfolioPreview';
import Team from '@/components/sections/Team';
import Testimonials from '@/components/sections/Testimonials';
import ContactCTA from '@/components/sections/ContactCTA';

export default function Home() {
  return (
    <>
      <SEO
        title="Home"
        description="QF-Media is a creative media agency producing cinematic video, branding, photography, and digital work for ambitious brands."
      />
      <Hero />
      <AboutPreview />
      <ServicesPreview />
      <PortfolioPreview />
      <Team />
      <Testimonials />
      <ContactCTA />
    </>
  );
}
