"use client"

import React, { useRef, useEffect, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const stats = [
  {
    number: 200,
    suffix: "+",
    label: "مشروع مكتمل",
    description: "مشاريع ناجحة أنجزناها بأعلى معايير الجودة",
  },
  {
    number: 10,
    suffix: "+",
    label: "سنوات خبرة",
    description: "عقد من التميز في قطاع المقاولات",
  },
  {
    number: 95,
    suffix: "%",
    label: "رضا العملاء",
    description: "نسبة رضا تعكس التزامنا بالتميز",
  },
  {
    number: 20,
    suffix: "+",
    label: "عضو فريق",
    description: "كوادر مهنية متخصصة ومؤهلة",
  },
]

function AnimatedCounter({
  target,
  suffix,
}: {
  target: number
  suffix: string
}) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const triggered = useRef(false)

  useEffect(() => {
    if (!ref.current) return

    const trigger = ScrollTrigger.create({
      trigger: ref.current,
      start: "top 95%",
      onEnter: () => {
        if (triggered.current) return
        triggered.current = true
        const obj = { val: 0 }
        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: "power2.out",
          onUpdate: () => setCount(Math.round(obj.val)),
        })
      },
    })

    return () => trigger.kill()
  }, [target])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !cardsRef.current) return
    const ctx = gsap.context(() => {
      const items = cardsRef.current!.querySelectorAll(".stat-item")
      gsap.fromTo(
        items,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 85%",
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
      className="section-padding-compact border-y border-border-color/30 bg-surface"
    >
      <div className="site-container">
        <div
          ref={cardsRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10"
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-item text-center md:text-right group"
            >
              <div
                className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground mb-stack-sm transition-colors duration-300 group-hover:text-primary"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                <AnimatedCounter target={stat.number} suffix={stat.suffix} />
              </div>
              <div className="w-12 h-0.5 bg-primary mb-stack-md mx-auto md:mx-0 md:mr-0" />
              <h3
                className="text-base font-bold text-foreground mb-stack-sm"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {stat.label}
              </h3>
              <p className="text-xs text-text-muted leading-relaxed">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
