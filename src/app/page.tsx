'use client';

import React from 'react';
import FlowArt, { FlowSection } from '@/components/ui/story-scroll';
import { CinematicFooter } from '@/components/ui/motion-footer';
import Navbar from '@/components/sections/Navbar';
import HeroSection from '@/components/sections/HeroSection';
import ServicesSection from '@/components/sections/ServicesSection';
import StatsSection from '@/components/sections/StatsSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import CTASection from '@/components/sections/CTASection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import ConsultationSection from '@/components/sections/ConsultationSection';
import TeamSection from '@/components/sections/TeamSection';
import FAQSection from '@/components/sections/FAQSection';

export default function Home() {
  return (
    <div className="relative w-full bg-background min-h-screen selection:bg-primary/30 overflow-x-hidden">
      {/* Fixed Navbar */}
      <Navbar />

      {/* FlowArt Scroll Sections */}
      <FlowArt aria-label="موقع الفرسان للمقاولات الهندسية">
        {/* Section 1: Hero */}
        <FlowSection
          aria-label="القسم الرئيسي"
          style={{ backgroundColor: '#0a0a0a', color: '#f5f5f5', padding: 0 }}
          className="!p-0"
        >
          <div className="w-full min-h-screen">
            <HeroSection />
          </div>
        </FlowSection>

        {/* Section 2: Services + Stats */}
        <FlowSection
          aria-label="الخدمات والإحصائيات"
          style={{ backgroundColor: '#0a0a0a', color: '#f5f5f5', padding: 0 }}
          className="!p-0"
        >
          <div className="w-full">
            <ServicesSection />
            <StatsSection />
          </div>
        </FlowSection>

        {/* Section 3: Experience + Projects */}
        <FlowSection
          aria-label="الخبرة والمشاريع"
          style={{ backgroundColor: '#111111', color: '#f5f5f5', padding: 0 }}
          className="!p-0"
        >
          <div className="w-full">
            <ExperienceSection />
            <ProjectsSection />
          </div>
        </FlowSection>

        {/* Section 4: CTA + Testimonials */}
        <FlowSection
          aria-label="آراء العملاء"
          style={{ backgroundColor: '#0a0a0a', color: '#f5f5f5', padding: 0 }}
          className="!p-0"
        >
          <div className="w-full">
            <CTASection />
            <TestimonialsSection />
          </div>
        </FlowSection>

        {/* Section 5: Consultation + Team + FAQ */}
        <FlowSection
          aria-label="التواصل والفريق"
          style={{ backgroundColor: '#0a0a0a', color: '#f5f5f5', padding: 0 }}
          className="!p-0"
        >
          <div className="w-full">
            <ConsultationSection />
            <TeamSection />
            <FAQSection />
          </div>
        </FlowSection>
      </FlowArt>

      {/* Cinematic Footer */}
      <CinematicFooter />
    </div>
  );
}
