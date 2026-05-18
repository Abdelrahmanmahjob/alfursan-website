"use client"

import React, { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { AnimatePresence, motion } from "framer-motion"
import { Phone, Menu, X } from "lucide-react"

const navLinks = [
  { label: "الرئيسية", href: "#hero" },
  { label: "خدماتنا", href: "#services" },
  { label: "مشاريعنا", href: "#projects" },
  { label: "فريقنا", href: "#team" },
  { label: "الأسئلة الشائعة", href: "#faq" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const navRef = useRef<HTMLElement | null>(null)
  const logoRef = useRef<HTMLDivElement | null>(null)
  const linksContainerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!logoRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        logoRef.current,
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 1, ease: "power3.out", delay: 0.2 },
      )
      if (linksContainerRef.current) {
        const links = linksContainerRef.current.querySelectorAll("a")
        gsap.fromTo(
          links,
          { opacity: 0, y: -20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.1,
            delay: 0.5,
          },
        )
      }
    })
    return () => ctx.revert()
  }, [])

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault()
    setIsOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" })
      try {
        history.pushState(null, "", href)
      } catch (err) {
        /* ignore */
      }
    } else {
      // fallback: set location hash to attempt navigation
      try {
        window.location.hash = href
      } catch (err) {
        /* ignore */
      }
    }
  }

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-100 transition-all duration-500 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl nav-bar-scrolled"
          : "bg-transparent nav-bar"
      }`}
    >
      <div className="site-container flex items-center justify-between">
        {/* Logo */}
        <div ref={logoRef} className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded flex items-center justify-center">
            <span
              className="text-white font-black text-xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              ف
            </span>
          </div>
          <div>
            <h1
              className="text-lg font-black text-foreground leading-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              الفرسان
            </h1>
            <p className="text-[10px] text-text-muted tracking-wider">
              للمقاولات الهندسية
            </p>
          </div>
        </div>

        {/* Desktop Links */}
        <div
          ref={linksContainerRef}
          className="hidden lg:flex items-center gap-8"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="inline-block text-sm font-medium text-text-secondary hover:text-primary transition-colors duration-300 relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 right-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-4">
          <a
            href="tel:+966500000000"
            className="hidden md:inline-flex btn btn-primary"
          >
            <Phone className="w-4 h-4" />
            احجز استشارتك
          </a>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center text-foreground"
            aria-label="القائمة"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-surface/95 backdrop-blur-xl border-t border-border-color/30"
          >
            <div className="site-container py-6 flex flex-col gap-4">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="block text-lg font-medium text-text-secondary hover:text-primary transition-colors py-2 border-b border-border-color/20"
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href="tel:+966500000000"
                className="btn btn-primary w-full text-center mt-2"
              >
                <Phone className="w-4 h-4" />
                احجز استشارتك
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
