"use client"

import React, { useRef, useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowLeft, Zap } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        },
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="section-padding relative overflow-hidden"
    >
      {/* BG Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1920&q=80"
          alt="خلفية"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/80" />
        <div className="absolute inset-0 bg-linear-to-l from-primary/20 to-transparent" />
      </div>

      {/* Decorative */}
      <div className="absolute top-10 left-10 w-32 h-32 border border-primary/20 rounded-full animate-rotate-slow pointer-events-none" />
      <div
        className="absolute bottom-10 right-10 w-20 h-20 border border-primary/10 rounded-full animate-rotate-slow pointer-events-none"
        style={{ animationDirection: "reverse" }}
      />

      <div className="relative z-10 site-container">
        <div ref={contentRef} className="site-container-narrow">
          <div className="section-label mb-stack-md">
            <Zap className="w-5 h-5 text-primary" />
            <span className="text-primary text-sm font-bold">ابدأ الآن</span>
          </div>
          <h2
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white leading-[1.1] mb-stack-md"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            جدّد <span className="text-primary">منزلك</span>
            <br />
            الآن بسهولة وبدون <span className="text-primary">جهد</span>
          </h2>
          <p className="text-white/60 text-base md:text-lg leading-relaxed mb-stack-xl max-w-xl">
            تواصل معنا اليوم واحصل على استشارة مجانية من خبرائنا. نحن هنا لتحويل
            رؤيتك إلى واقع يفوق التوقعات.
          </p>
          <div className="flex flex-wrap gap-stack">
            <a href="#consultation" className="btn btn-primary">
              تواصل معنا
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            </a>
            <a href="tel:+966500000000" className="btn btn-outline">
              اتصل الآن
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
