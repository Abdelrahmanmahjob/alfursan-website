"use client"

import React, { useRef, useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion } from "framer-motion"
import { ArrowLeft, Calendar, User, MapPin } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    number: "01",
    title: "تجديد فيلا سكنية عصرية",
    client: "عائلة المنصور",
    duration: "4 أشهر",
    location: "الرياض",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    category: "تجديد شامل",
  },
  {
    number: "02",
    title: "تصميم مكتب فاخر",
    client: "شركة الخليج",
    duration: "3 أشهر",
    location: "جدة",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    category: "تصميم داخلي",
  },
  {
    number: "03",
    title: "تجديد منزل كامل",
    client: "عائلة السعيد",
    duration: "6 أشهر",
    location: "الدمام",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
    category: "تجديد كامل",
  },
]

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const projectsRef = useRef<HTMLDivElement>(null)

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

      if (projectsRef.current) {
        const items = projectsRef.current.querySelectorAll(".project-card")
        gsap.fromTo(
          items,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.2,
            scrollTrigger: {
              trigger: projectsRef.current,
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
      id="projects"
      className="py-15 bg-surface relative"
    >
      <div className="site-container">
        {/* Heading */}
        <div
          ref={headingRef}
          className="flex flex-col md:flex-row md:items-end justify-between gap-grid mb-section-header-mb"
        >
          <div className="mb-stack-md">
            <div className="section-label mb-stack-md">
              <div className="w-10 h-0.5 bg-primary" />
              <span className="text-primary text-sm font-bold tracking-wider">
                معرض المشاريع
              </span>
            </div>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              عرض التجديد
              <br />
              للحياة <span className="text-primary">العصرية</span>
            </h2>
          </div>
          {/* <a
            href="#"
            className="group flex mb-stack-md items-center gap-2 text-primary text-sm font-bold hover:gap-4 transition-all duration-300"
          >
            عرض جميع المشاريع
            <ArrowLeft className="w-4 h-4" />
          </a> */}
        </div>

        {/* Projects */}
        <div ref={projectsRef} className="flex flex-col gap-stack-lg">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.3 }}
              className="project-card group grid grid-cols-1 lg:grid-cols-2 gap-0 bg-surface-card border border-border-color rounded overflow-hidden cursor-pointer"
            >
              {/* Image */}
              <div
                className={`relative aspect-16/10 overflow-hidden ${index % 2 === 1 ? "lg:order-2" : ""}`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Category badge */}
                <div className="absolute top-4 right-4 badge">
                  <span className="text-white text-xs font-bold">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div
                className={`card-padding flex flex-col justify-between ${index % 2 === 1 ? "lg:order-1" : ""}`}
              >
                <div>
                  {/* Number */}
                  <span
                    className="text-6xl md:text-7xl font-black text-primary/20 group-hover:text-primary/40 transition-colors duration-500"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {project.number}
                  </span>

                  <h3
                    className="text-2xl md:text-3xl font-bold mt-4 mb-6 group-hover:text-primary transition-colors duration-300"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {project.title}
                  </h3>
                </div>

                {/* Metadata */}
                <div className="flex flex-wrap gap-stack py-stack-md border-t border-border-color/50">
                  <div className="flex items-center gap-stack text-text-muted">
                    <User className="w-4 h-4 text-primary" />
                    <span className="text-sm">{project.client}</span>
                  </div>
                  <div className="flex items-center gap-stack text-text-muted">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span className="text-sm">{project.duration}</span>
                  </div>
                  <div className="flex items-center gap-stack text-text-muted">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span className="text-sm">{project.location}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
