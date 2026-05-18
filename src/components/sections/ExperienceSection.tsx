"use client"

import React, { useRef, useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion } from "framer-motion"
import { Shield, Award, Sparkles } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    icon: Shield,
    title: "مواد بناء فاخرة",
    description:
      "نستخدم أفضل المواد المعتمدة عالمياً لضمان متانة وجمال يدوم لسنوات طويلة.",
  },
  {
    icon: Award,
    title: "ضمان رضا العملاء",
    description:
      "نقدم ضمانات شاملة على جميع أعمالنا مع متابعة مستمرة لضمان رضاكم التام.",
  },
  {
    icon: Sparkles,
    title: "تشطيبات احترافية",
    description:
      "لمسات نهائية دقيقة تعكس خبرتنا الطويلة واهتمامنا بأدق التفاصيل.",
  },
]

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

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
            start: "top 95%",
            toggleActions: "play none none reverse",
          },
        },
      )

      if (gridRef.current) {
        const items = gridRef.current.querySelectorAll(".exp-item")
        gsap.fromTo(
          items,
          { y: 60, opacity: 0, scale: 0.9 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.15,
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          },
        )
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="section-padding relative overflow-hidden"
    >
      {/* BG decoration */}
      <div className="absolute top-0 left-0 w-150  bg-primary/3 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="site-container">
        {/* Heading */}
        <div ref={headingRef} className="text-center section-header-spacing">
          <div className="section-label-center">
            <div className="w-10 h-0.5 bg-primary" />
            <span className="text-primary text-sm font-bold tracking-wider">
              الجودة المضمونة
            </span>
            <div className="w-10 h-0.5 bg-primary" />
          </div>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            اختبر <span className="text-primary">الفرق</span>
            <br />
            جودة مضمونة
          </h2>
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-grid items-start"
        >
          {/* Large Image */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4 }}
            className="exp-item relative rounded overflow-hidden aspect-4/3 group"
          >
            <img
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80"
              alt="جودة البناء"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-0 right-0 card-padding">
              <p
                className="text-white font-bold text-lg"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                تصميم يتحدث عن نفسه
              </p>
              <p className="text-white/60 text-sm">معايير بناء عالمية</p>
            </div>
          </motion.div>

          {/* Features + Small Image */}
          <div className="flex flex-col gap-stack-lg">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ x: -8 }}
                transition={{ duration: 0.3 }}
                className="exp-item flex flex-col items-center text-center md:text-right md:flex-row gap-stack bg-surface-card border border-border-color rounded card-padding group cursor-pointer"
              >
                <div className="shrink-0 w-12 h-12 bg-primary/10 rounded flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3
                    className="text-lg font-bold text-foreground mb-stack-sm group-hover:text-primary transition-colors"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {feature.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Small image */}
            {/* <motion.div
              whileHover={{ scale: 1.02 }}
              className="exp-item relative rounded overflow-hidden aspect-video group"
            >
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80"
                alt="تصميم داخلي"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
            </motion.div> */}
          </div>
        </div>
      </div>
    </section>
  )
}
