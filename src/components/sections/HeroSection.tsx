'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { motion } from 'framer-motion';
import { ArrowLeft, Play } from 'lucide-react';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const decorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      tl.fromTo(
        overlayRef.current,
        { scaleX: 1 },
        { scaleX: 0, duration: 1.2, ease: 'power4.inOut', transformOrigin: 'left' }
      );

      tl.fromTo(
        headingRef.current?.querySelectorAll('.hero-word') || [],
        { y: 120, opacity: 0, rotateX: -30 },
        { y: 0, opacity: 1, rotateX: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12 },
        '-=0.5'
      );

      tl.fromTo(
        subRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
        '-=0.3'
      );

      tl.fromTo(
        ctaRef.current?.children || [],
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.15 },
        '-=0.3'
      );

      tl.fromTo(
        decorRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.7)' },
        '-=0.5'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80"
          alt="خلفية البناء"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-black/90 via-black/75 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
      </div>

      {/* Reveal Overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 z-10 bg-primary"
        style={{ transformOrigin: 'left center' }}
      />

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full z-[1] pointer-events-none overflow-hidden">
        {/* Grid lines */}
        <div className="absolute top-0 right-[20%] w-px h-full bg-white/5" />
        <div className="absolute top-0 right-[40%] w-px h-full bg-white/5" />
        <div className="absolute top-0 right-[60%] w-px h-full bg-white/5" />
        <div className="absolute top-0 right-[80%] w-px h-full bg-white/5" />
        
        {/* Corner decorations */}
        <div className="absolute top-24 right-10 w-20 h-20 border-t-2 border-r-2 border-primary/30" />
        <div className="absolute bottom-20 left-10 w-20 h-20 border-b-2 border-l-2 border-primary/30" />
      </div>

      {/* Content */}
      <div className="relative z-[5] max-w-[1400px] mx-auto px-5 md:px-10 w-full pt-32 pb-20">
        <div className="max-w-3xl">
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.5, duration: 0.6 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-10 h-[2px] bg-primary" />
            <span className="text-primary text-sm font-bold tracking-wider">الفرسان للمقاولات الهندسية</span>
          </motion.div>

          {/* Heading */}
          <h2
            ref={headingRef}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.95] mb-8"
            style={{ fontFamily: 'var(--font-heading)', perspective: '1000px' }}
          >
            <span className="hero-word inline-block text-white">تجديد</span>{' '}
            <span className="hero-word inline-block text-white">يعيد</span>
            <br />
            <span className="hero-word inline-block text-primary">تعريف</span>{' '}
            <span className="hero-word inline-block text-primary">الراحة</span>
          </h2>

          {/* Subtitle */}
          <p
            ref={subRef}
            className="text-base md:text-lg text-white/70 max-w-xl leading-relaxed mb-10"
          >
            نحن متخصصون في تحويل المنازل إلى <strong className="text-white">منازل أحلامكم</strong>،
            مع سنوات من الخبرة في تجديد المنازل و<strong className="text-primary">التصميم الداخلي</strong>
          </p>

          {/* CTA Buttons */}
          <div ref={ctaRef} className="flex flex-wrap gap-4">
            <a
              href="#consultation"
              className="group flex items-center gap-3 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded text-sm font-bold transition-all duration-300 hover:scale-105 glow-red"
            >
              احجز استشارتك
              <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
            </a>
            <a
              href="#projects"
              className="group flex items-center gap-3 border-2 border-white/30 hover:border-primary text-white px-8 py-4 rounded text-sm font-bold transition-all duration-300 hover:bg-white/5"
            >
              <Play className="w-4 h-4" />
              شاهد أعمالنا
            </a>
          </div>
        </div>

        {/* Decorative big number */}
        <div
          ref={decorRef}
          className="hidden lg:block absolute left-10 bottom-20"
        >
          <div className="text-[180px] font-black text-white/[0.03] leading-none" style={{ fontFamily: 'var(--font-heading)' }}>
            2026
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[5] flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-xs">اكتشف المزيد</span>
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1.5">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-primary"
          />
        </div>
      </motion.div>
    </section>
  );
}
