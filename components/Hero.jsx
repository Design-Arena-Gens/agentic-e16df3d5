"use client";
import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { ThreeScene } from '@/components/ThreeScene';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.2]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-headline',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 0.2 }
      );
      gsap.fromTo(
        '.hero-sub',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 0.9, duration: 1.1, ease: 'power3.out', delay: 0.35 }
      );
      gsap.fromTo(
        '.hero-cta',
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.5 }
      );

      // Snap to sections
      ScrollTrigger.create({
        trigger: '#hero',
        start: 'top top',
        end: 'bottom+=100 top',
        snap: {
          snapTo: [0, 0.5, 1],
          duration: 0.4,
          ease: 'power1.inOut',
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={ref} className="relative min-h-[95svh] overflow-hidden">
      <ThreeScene />
      <div className="section relative z-10 flex min-h-[95svh] flex-col items-center justify-center text-center">
        <motion.h1 style={{ y, opacity }} className="hero-headline text-5xl md:text-7xl font-semibold gradient-text tracking-tight">
          B2B Growth, Amplified by AI
        </motion.h1>
        <motion.p style={{ y }} className="hero-sub mt-6 max-w-2xl text-white/80 text-lg md:text-xl">
          Predictive campaigns, intelligent optimization, and real-time collaboration. Minimal, fast, and cinematic.
        </motion.p>
        <motion.div style={{ y }} className="hero-cta mt-10 flex items-center gap-4">
          <Button className="shadow-lg shadow-white/10">Start free trial</Button>
          <Button variant="ghost">Book a demo</Button>
        </motion.div>
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 w-full opacity-80">
          {['+42% CTR', '?35% CAC', '3.2? ROAS', '99.9% uptime'].map((kpi) => (
            <div key={kpi} className="glass rounded-xl py-3 text-sm md:text-base">
              {kpi}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
