"use client"

import React, { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { AnimatePresence, motion } from "framer-motion"
import { Phone, Menu, X } from "lucide-react"
import { usePathname } from "next/navigation"
import Link from "next/link"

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
  const [pendingScroll, setPendingScroll] = useState<string | null>(null)
  const [activeSection, setActiveSection] = useState<string>("#hero") // 🌟 حالة السكشن النشط

  const pathname = usePathname()

  const navRef = useRef<HTMLElement | null>(null)
  const logoRef = useRef<HTMLDivElement | null>(null)
  const linksContainerRef = useRef<HTMLDivElement | null>(null)

  // 1. مراقبة السكرول لتغيير خلفية النيوبار (Glassmorphism)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // 2. 🌟 الجزء السحري: مراقبة السكاشن النشطة (Intersection Observer)
  useEffect(() => {
    if (pathname !== "/") return

    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -70% 0px", // يحدد المنطقة اللي بنعتبر فيها السكشن "نشط" (قريب من التوب)
      threshold: 0,
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(`#${entry.target.id}`)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    // مراقبة كل السكاشن الموجودة في اللينكات
    navLinks.forEach((link) => {
      const section = document.querySelector(link.href)
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [pathname])

  // 3. أنميشن الدخول بـ GSAP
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

  // 4. دالة السكرول الموحدة
  const executeScroll = (targetId: string) => {
    const target = document.querySelector(targetId)
    if (target) {
      const elementPosition =
        target.getBoundingClientRect().top + window.scrollY
      const offsetPosition = elementPosition

      window.scrollTo({ top: offsetPosition, behavior: "smooth" })
    }
  }

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (pathname === "/") {
      e.preventDefault()
      if (isOpen) {
        setPendingScroll(href)
        setIsOpen(false)
      } else {
        executeScroll(href)
      }
    } else {
      setIsOpen(false)
    }
  }

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-100 transition-all duration-500 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl py-3"
          : "bg-transparent py-5"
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
          {navLinks.map((link) => {
            const isActive = activeSection === link.href && pathname === "/"
            return (
              <Link
                key={link.href}
                href={pathname === "/" ? link.href : `/${link.href}`}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-sm font-medium transition-all duration-300 relative group ${
                  isActive
                    ? "text-primary"
                    : "text-text-secondary hover:text-primary"
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 right-0 h-0.5 bg-primary transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            )
          })}
        </div>

        {/* CTA */}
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
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence
        onExitComplete={() => {
          if (pendingScroll) {
            executeScroll(pendingScroll)
            setPendingScroll(null)
          }
        }}
      >
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-surface/95 backdrop-blur-xl border-t border-border-color/30"
          >
            <div className="site-container py-6 flex flex-col gap-4">
              {navLinks.map((link, i) => {
                const isActive = activeSection === link.href && pathname === "/"
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <Link
                      href={pathname === "/" ? link.href : `/${link.href}`}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className={`block text-lg font-medium transition-colors py-2 border-b border-border-color/20 ${
                        isActive
                          ? "text-primary border-primary/30"
                          : "text-text-secondary"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                )
              })}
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
