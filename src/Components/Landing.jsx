import React from 'react';
import { Header } from './Header';
import { Hero } from './Hero';
import { BorderlessLiquidity } from './BorderlessLiquidity';
import { Service } from './Service';
import { Security } from './Security';
import { Onboarding } from './Onboarding';
import { PrivateWealth } from './PrivateWealth';
import { Testimonial } from './Testimonial';
import { CTA } from './CTA';
import { Footer } from './Footer';

export const Landing = () => {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: `
          linear-gradient(0deg, #FFFFFF, #FFFFFF),
          linear-gradient(0deg, #F8FAF8, #F8FAF8)
        `,
      }}
    >
      <Header />
      <Hero/>
      <BorderlessLiquidity/>
      <Service/>
      <Security/>
      <Onboarding/>
      <PrivateWealth/>
      <Testimonial/>
      <CTA/>
      <Footer/>
      
      {/* Hero Section will go here (with its own dark gradient) */}
    </div>
  );
};