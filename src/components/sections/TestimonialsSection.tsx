"use client"

import React, { useRef, useEffect, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion, AnimatePresence } from "framer-motion"
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    name: "أحمد المنصور",
    role: "صاحب فيلا بالرياض",
    text: "الفرسان حولت رؤيتنا إلى واقع مذهل. الاهتمام بالتفاصيل والجودة والتشطيبات الفاخرة والمواد المستخدمة فاقت كل توقعاتنا بمراحل.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
  {
    name: "سارة العتيبي",
    role: "مالكة مكتب تجاري",
    text: "خبرة الفريق وإبداعهم في التصميم الداخلي أعطت مكتبنا هوية فريدة. العمل معهم كان تجربة احترافية بامتياز.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    name: "خالد السعيد",
    role: "مستثمر عقاري",
    text: "تعاملت مع الفرسان في عدة مشاريع وفي كل مرة يثبتون أنهم الخيار الأفضل. التزام بالمواعيد وجودة لا تضاهى.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
  },
]

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length)
  const prev = () =>
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-surface relative overflow-hidden"
    >
      {/* Background decorative text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none">
        <span
          className="text-[20vw] font-black text-white/1.5"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          آراء
        </span>
      </div>

      <div className="site-container relative z-10">
        {/* Heading */}
        <div ref={headingRef} className="text-center section-header-spacing">
          <div className="section-label-center">
            <div className="w-10 h-0.5 bg-primary" />
            <span className="text-primary text-sm font-bold tracking-wider">
              شهادات العملاء
            </span>
            <div className="w-10 h-0.5 bg-primary" />
          </div>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            ماذا يقول <span className="text-primary">عملاؤنا</span>
            <br />
            عن التجديد
          </h2>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-grid items-center">
          {/* Counter */}
          <div className="text-center lg:text-right">
            <div
              className="text-7xl sm:text-8xl md:text-9xl font-black text-primary mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              1479+
            </div>
            <p
              className="text-xl text-foreground font-bold mb-2"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              عميل سعيد
            </p>
            <p className="text-text-muted text-sm max-w-md">
              عملاء وثقوا بنا لتحويل مساحاتهم إلى أماكن أحلامهم. انضم إليهم
              اليوم.
            </p>
          </div>

          {/* Testimonial Card */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="h-90 bg-surface-card border border-border-color rounded card-padding relative"
              >
                {/* Quote icon */}
                <Quote className="w-10 h-10 text-primary/20 mb-stack-md" />

                {/* Stars */}
                <div className="flex gap-stack mb-stack-md">
                  {Array.from({ length: testimonials[current].rating }).map(
                    (_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-accent-gold fill-accent-gold"
                      />
                    ),
                  )}
                </div>

                {/* Text */}
                <p className="text-foreground text-base md:text-lg leading-relaxed mb-stack-lg">
                  &ldquo;{testimonials[current].text}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-stack">
                  <img
                    src={testimonials[current].image}
                    alt={testimonials[current].name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-primary/30"
                  />
                  <div>
                    <p className="font-bold text-foreground">
                      {testimonials[current].name}
                    </p>
                    <p className="text-sm text-text-muted">
                      {testimonials[current].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div
              className="flex gap-3 mt-6 justify-center lg:justify-start"
              style={{ marginTop: "2rem" }}
            >
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-border-color flex items-center justify-center text-text-muted hover:text-primary hover:border-primary transition-colors"
                aria-label="السابق"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    i === current
                      ? "bg-primary w-8"
                      : "bg-border-color hover:bg-text-muted"
                  }`}
                  aria-label={`شهادة ${i + 1}`}
                />
              ))}
              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-border-color flex items-center justify-center text-text-muted hover:text-primary hover:border-primary transition-colors"
                aria-label="التالي"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
