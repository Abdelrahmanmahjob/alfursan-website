"use client"

import React, { useRef, useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Phone, ArrowLeft, Clock, CheckCircle } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

export default function ConsultationSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 60, opacity: 1 },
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
      id="consultation"
      className="relative section-padding overflow-hidden"
    >
      {/* BG */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=1920&q=80"
          alt="استشارات البناء"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/90" />
        <div className="absolute inset-0 bg-linear-to-l from-black/30 to-transparent" />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 z-1 pointer-events-none opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 site-container">
        <div
          ref={contentRef}
          className="flex flex-col md:flex-row items-center justify-between gap-grid"
        >
          <div className="max-w-2xl">
            <h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-stack-md"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              احجز استشارتك
              <br />
              المجانية <span className="opacity-80">اليوم</span>
            </h2>
            <p className="text-white/80 text-base md:text-lg leading-relaxed mb-stack-lg">
              تواصل مع خبرائنا واحصل على تقييم مجاني شامل لمشروعك. نحن ملتزمون
              بتقديم أفضل الحلول الهندسية.
            </p>

            {/* Benefits */}
            <div className="flex flex-col gap-stack mb-stack-xl">
              {[
                "استشارة مجانية بدون أي التزامات",
                "تقييم شامل للمشروع من خبراء متخصصين",
                "عرض سعر تفصيلي وشفاف",
                "بدء التنفيذ خلال أسبوع",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-stack">
                  <CheckCircle className="w-5 h-5 text-white shrink-0" />
                  <span className="text-white/90 text-sm">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-stack-lg">
              <a
                href="tel:+966500000000"
                className="group btn bg-white text-primary hover:shadow-xl"
              >
                <Phone className="w-4 h-4" />
                اتصل بنا الآن
              </a>
              <a
                href="https://wa.me/966500000000"
                className="group btn btn-outline border-white hover:bg-white hover:text-primary"
              >
                واتساب
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              </a>
            </div>
          </div>

          {/* Info card */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded card-padding max-w-sm w-full">
            <div className="flex items-center gap-stack mb-stack-md">
              <Clock className="w-6 h-6 text-white" />
              <span
                className="text-white font-bold text-lg"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                أوقات العمل
              </span>
            </div>
            <div className="flex flex-col gap-stack text-white/80 text-sm">
              <div className="flex justify-between border-b border-white/10 pb-stack-sm">
                <span>السبت - الخميس</span>
                <span className="font-bold text-white">8:00 ص - 6:00 م</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-stack-sm">
                <span>الجمعة</span>
                <span className="font-bold text-white">مغلق</span>
              </div>
              <div className="flex justify-between">
                <span>خدمة الطوارئ</span>
                <span className="font-bold text-white">24/7</span>
              </div>
            </div>
            <div className="mt-stack-lg pt-stack-md border-t border-white/10 text-center">
              <p className="text-white/60 text-xs mb-stack-sm">أو راسلنا على</p>
              <p className="text-white font-bold">info@alfursan.sa</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
