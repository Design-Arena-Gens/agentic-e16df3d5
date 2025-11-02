"use client";
import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { Charts } from '@/components/Charts';
import { Pricing } from '@/components/Pricing';
import { Testimonials } from '@/components/Testimonials';
import { Footer } from '@/components/Footer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect } from 'react';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  useEffect(() => {
    const sections = gsap.utils.toArray('section');
    sections.forEach((sec) => {
      ScrollTrigger.create({
        trigger: sec,
        start: 'top center',
        onEnter: () => {
          const top = typeof sec.offsetTop === 'number' ? sec.offsetTop : 0;
          window.scrollTo({ top, behavior: 'smooth' });
        },
      });
    });
  }, []);

  return (
    <main>
      <Hero />
      <Features />
      <Charts />
      <Pricing />
      <Testimonials />
      <Footer />
    </main>
  );
}
