import React from 'react';
import { Header } from '@/components/landingpage/Header';
import { Hero } from '@/components/landingpage/Hero';
import { TrustedBy } from '@/components/landingpage/TrustedBy';
import { HowItWorks } from '@/components/landingpage/HowItWorks';
import { Pricing } from '@/components/landingpage/Pricing';
import { CTA } from '@/components/landingpage/CTA';
import { Footer } from '@/components/landingpage/Footer';
import ScrollAnimationWrapper from '@/components/landingpage/ScrollAnimationWrapper';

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
          <ScrollAnimationWrapper>
            <TrustedBy />
          </ScrollAnimationWrapper>
          <ScrollAnimationWrapper>
            <HowItWorks />
          </ScrollAnimationWrapper>
          <ScrollAnimationWrapper>
            <Pricing />
          </ScrollAnimationWrapper>
          <ScrollAnimationWrapper>
            <CTA />
          </ScrollAnimationWrapper>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default Index;
