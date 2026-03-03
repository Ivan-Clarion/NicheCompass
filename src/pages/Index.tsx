import React from 'react';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { TrustedBy } from '@/components/TrustedBy';
import { HowItWorks } from '@/components/HowItWorks';
import { Pricing } from '@/components/Pricing';
import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/dist/tabler-icons.min.css"
      />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      
      <div className="min-h-screen bg-[#FFFEF5]">
        <Header />
        
        <main>
          <Hero />
          <TrustedBy />
          <HowItWorks />
          <Pricing />
          <CTA />
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default Index;
