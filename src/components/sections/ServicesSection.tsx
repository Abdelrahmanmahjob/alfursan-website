"use client"

import React, { useRef, useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion } from "framer-motion"
import {
  Hammer,
  Paintbrush,
  Ruler,
  Wrench,
  Home,
  Lightbulb,
} from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    icon: Hammer,
    title: "أعمال البناء والترميم",
    description:
      "خبرة واسعة في أعمال البناء والترميم الشامل للمنازل والمباني التجارية بأعلى معايير الجودة.",
  },
  {
    icon: Paintbrush,
    title: "التصميم الداخلي",
    description:
      "تصاميم داخلية عصرية وفريدة تجمع بين الجمال والوظيفية لتحويل مساحاتكم إلى تحف فنية.",
  },
  {
    icon: Ruler,
    title: "التخطيط الهندسي",
    description:
      "تخطيط هندسي دقيق يضمن الاستغلال الأمثل للمساحات مع مراعاة أعلى معايير السلامة.",
  },
  {
    icon: Wrench,
    title: "الصيانة والإصلاح",
    description:
      "خدمات صيانة دورية وإصلاحات سريعة لضمان الحفاظ على جودة وقيمة ممتلكاتكم.",
  },
  {
    icon: Home,
    title: "تجديد المنازل",
    description:
      "تحويل شامل للمنازل القديمة إلى مساحات عصرية مريحة تلبي تطلعاتكم وأحلامكم.",
  },
  {
    icon: Lightbulb,
    title: "الإضاءة والكهرباء",
    description:
      "حلول إضاءة ذكية وتمديدات كهربائية آمنة بأحدث التقنيات والمعايير العالمية.",
  },
]

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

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

      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll(".service-card")
        gsap.fromTo(
          cards,
          { y: 80, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 80%",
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
      id="services"
      className="section-padding relative"
    >
      <div className="site-container">
        {/* Heading */}
        <div ref={headingRef} className="section-header-spacing ">
          <div className="section-label">
            <div className="w-10 h-[2px] bg-primary" />
            <span className="text-primary text-sm font-bold tracking-wider">
              خدماتنا
            </span>
          </div>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            خدمات تجديد المنازل
            <br />
            <span className="text-primary">المتقدمة</span>
          </h2>
        </div>

        {/* Cards Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-grid"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="service-card group flex flex-col items-center text-center relative bg-surface-card border border-border-color rounded card-padding cursor-pointer overflow-hidden"
            >
              {/* Hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Top accent line */}
              <div className="absolute top-0 right-0 w-0 h-[2px] bg-primary transition-all duration-500 group-hover:w-full" />

              {/* Icon */}
              <div className="relative mb-stack-md w-14 h-14 bg-primary/10 rounded flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                <service.icon className="w-7 h-7 text-primary" />
              </div>

              {/* Content */}
              <h3
                className="relative text-xl font-bold text-foreground mb-stack-sm group-hover:text-primary transition-colors duration-300"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {service.title}
              </h3>
              <p className="relative text-sm text-text-muted leading-relaxed">
                {service.description}
              </p>

              {/* Number */}
              <div className="absolute top-4 left-4 text-6xl font-black text-white/[0.02] group-hover:text-primary/[0.05] transition-colors duration-500">
                {String(index + 1).padStart(2, "0")}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
