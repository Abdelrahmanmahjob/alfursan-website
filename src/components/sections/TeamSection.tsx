"use client";

import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { FaLinkedin, FaTwitter } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

gsap.registerPlugin(ScrollTrigger);

const team = [
  {
    name: "م. عبدالله الفرسان",
    role: "المدير العام",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
    description: "خبرة +15 سنة في إدارة المشاريع الهندسية الكبرى",
  },
  {
    name: "م. فاطمة الحربي",
    role: "مديرة التصميم",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    description: "متخصصة في التصميم الداخلي والمعماري المعاصر",
  },
  {
    name: "م. خالد الشمري",
    role: "مدير المشاريع",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    description: "إدارة مشاريع احترافية مع التزام صارم بالجدول الزمني",
  },
  {
    name: "م. نورة القحطاني",
    role: "مهندسة إنشائية",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    description: "تصميم إنشائي متقدم يجمع بين الأمان والجمال",
  },
];

export default function TeamSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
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
      );

      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll(".team-card");
        gsap.fromTo(
          cards,
          { y: 80, opacity: 0, rotateY: 15 },
          {
            y: 0,
            opacity: 1,
            rotateY: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.15,
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          },
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="team" className="py-24 md:py-32 relative">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-16 md:mb-20">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-[2px] bg-primary" />
            <span className="text-primary text-sm font-bold tracking-wider">
              فريقنا
            </span>
            <div className="w-10 h-[2px] bg-primary" />
          </div>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            تعرف على فريق
            <br />
            إدارة <span className="text-primary">المشاريع</span>
          </h2>
        </div>

        {/* Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {team.map((member, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -12 }}
              transition={{ duration: 0.3 }}
              className="team-card group relative bg-surface-card border border-border-color rounded overflow-hidden"
            >
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Social icons overlay */}
                <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  <a
                    href="#"
                    className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-primary transition-colors"
                  >
                    <FaLinkedin />
                  </a>
                  <a
                    href="#"
                    className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-primary transition-colors"
                  >
                    <FaTwitter />
                  </a>
                  <a
                    href="#"
                    className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-primary transition-colors"
                  >
                    <MdEmail />
                  </a>
                </div>

                {/* Name on image */}
                <div className="absolute bottom-4 left-4 right-16">
                  <h3
                    className="text-white font-bold text-lg mb-1"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {member.name}
                  </h3>
                  <p className="text-primary text-sm font-bold">
                    {member.role}
                  </p>
                </div>
              </div>

              {/* Description */}
              <div className="p-5">
                <p className="text-text-muted text-sm leading-relaxed">
                  {member.description}
                </p>
              </div>

              {/* Top accent */}
              <div className="absolute top-0 right-0 w-0 h-[3px] bg-primary transition-all duration-500 group-hover:w-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
