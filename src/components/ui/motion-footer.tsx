"use client"

import * as React from "react"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { cn } from "@/lib/utils"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export type MagneticButtonProps =
  React.ButtonHTMLAttributes<HTMLButtonElement> &
    React.AnchorHTMLAttributes<HTMLAnchorElement> & {
      as?: React.ElementType
    }

const MagneticButton = React.forwardRef<HTMLElement, MagneticButtonProps>(
  (
    { className, children, as: Component = "button", ...props },
    forwardedRef,
  ) => {
    const localRef = useRef<HTMLElement>(null)

    useEffect(() => {
      if (typeof window === "undefined") return
      const element = localRef.current
      if (!element) return

      const ctx = gsap.context(() => {
        const handleMouseMove = (e: MouseEvent) => {
          const rect = element.getBoundingClientRect()
          const h = rect.width / 2
          const w = rect.height / 2
          const x = e.clientX - rect.left - h
          const y = e.clientY - rect.top - w

          gsap.to(element, {
            x: x * 0.4,
            y: y * 0.4,
            rotationX: -y * 0.15,
            rotationY: x * 0.15,
            scale: 1.05,
            ease: "power2.out",
            duration: 0.4,
          })
        }

        const handleMouseLeave = () => {
          gsap.to(element, {
            x: 0,
            y: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            ease: "elastic.out(1, 0.3)",
            duration: 1.2,
          })
        }

        element.addEventListener("mousemove", handleMouseMove as EventListener)
        element.addEventListener("mouseleave", handleMouseLeave)

        return () => {
          element.removeEventListener(
            "mousemove",
            handleMouseMove as EventListener,
          )
          element.removeEventListener("mouseleave", handleMouseLeave)
        }
      }, element)

      return () => ctx.revert()
    }, [])

    return (
      <Component
        ref={(node: HTMLElement) => {
          ;(localRef as React.MutableRefObject<HTMLElement | null>).current =
            node
          if (typeof forwardedRef === "function") forwardedRef(node)
          else if (forwardedRef)
            (
              forwardedRef as React.MutableRefObject<HTMLElement | null>
            ).current = node
        }}
        className={cn("cursor-pointer", className)}
        {...props}
      >
        {children}
      </Component>
    )
  },
)
MagneticButton.displayName = "MagneticButton"

const MarqueeItem = () => (
  <div className="flex items-center space-x-12 space-x-reverse px-6">
    <span>التميز في البناء</span> <span className="text-primary/60">✦</span>
    <span>جودة لا تضاهى</span> <span className="text-primary/60">✦</span>
    <span>خبرة +10 سنوات</span> <span className="text-primary/60">✦</span>
    <span>تصميم إبداعي</span> <span className="text-primary/60">✦</span>
    <span>رضا العملاء أولاً</span> <span className="text-primary/60">✦</span>
    <span>الفرسان للمقاولات</span> <span className="text-primary/60">✦</span>
  </div>
)

export function CinematicFooter() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const giantTextRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const linksRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === "undefined") return
    if (!wrapperRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        giantTextRef.current,
        { y: "10vh", scale: 0.8, opacity: 0 },
        {
          y: "0vh",
          scale: 1,
          opacity: 1,
          ease: "power1.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 80%",
            end: "bottom bottom",
            scrub: 1,
          },
        },
      )

      gsap.fromTo(
        [headingRef.current, linksRef.current],
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 40%",
            end: "bottom bottom",
            scrub: 1,
          },
        },
      )
    }, wrapperRef)

    return () => ctx.revert()
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div
      ref={wrapperRef}
      className="relative h-screen w-full"
      style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
    >
      <footer className="fixed bottom-0 left-0 flex h-screen w-full flex-col justify-between overflow-hidden bg-background text-foreground cinematic-footer-wrapper">
        {/* Aurora */}
        <div className="footer-aurora absolute left-1/2 top-1/2 h-[60vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 animate-breathe rounded-[50%] blur-[80px] pointer-events-none z-0" />
        <div className="footer-bg-grid absolute inset-0 z-0 pointer-events-none" />

        {/* Giant BG text */}
        <div
          ref={giantTextRef}
          className="footer-giant-bg-text absolute bottom-[5vh] left-1/2 -translate-x-1/2 whitespace-nowrap z-0 pointer-events-none select-none"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          الفرسان
        </div>

        {/* Marquee */}
        <div className="absolute top-14 left-0 w-full overflow-hidden border-y border-border-color/50 bg-background/60 backdrop-blur-md py-4 z-10 -rotate-2 scale-110 shadow-2xl">
          <div className="flex w-max animate-scroll-marquee text-xs md:text-sm font-bold tracking-[0.3em] text-text-muted uppercase">
            <MarqueeItem />
            <MarqueeItem />
          </div>
        </div>

        {/* Center Content */}
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 mt-20 w-full max-w-5xl mx-auto">
          <h2
            ref={headingRef}
            className="text-5xl md:text-8xl font-black footer-text-glow tracking-tighter mb-12 text-center"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            هل أنت جاهز للبدء؟
          </h2>

          <div
            ref={linksRef}
            className="flex flex-col items-center gap-6 w-full"
          >
            <div className="flex flex-wrap justify-center gap-4 w-full">
              <MagneticButton
                as="a"
                href="tel:+966500000000"
                className="footer-glass-pill pill-lg rounded-full text-foreground text-sm md:text-base flex items-center gap-3 group"
              >
                <svg
                  className="w-6 h-6 text-text-muted group-hover:text-foreground transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                اتصل بنا الآن
              </MagneticButton>

              <MagneticButton
                as="a"
                href="https://wa.me/966500000000"
                className="footer-glass-pill pill-lg rounded-full text-foreground text-sm md:text-base flex items-center gap-3 group"
              >
                <svg
                  className="w-6 h-6 text-text-muted group-hover:text-foreground transition-colors"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                واتساب
              </MagneticButton>
            </div>

            <div className="flex flex-wrap justify-center gap-3 md:gap-6 w-full mt-2">
              <MagneticButton
                as="a"
                href="#services"
                className="footer-glass-pill pill-sm rounded-full text-text-muted font-medium text-xs md:text-sm hover:text-foreground"
              >
                خدماتنا
              </MagneticButton>
              <MagneticButton
                as="a"
                href="#projects"
                className="footer-glass-pill pill-sm rounded-full text-text-muted font-medium text-xs md:text-sm hover:text-foreground"
              >
                مشاريعنا
              </MagneticButton>
              <MagneticButton
                as="a"
                href="#team"
                className="footer-glass-pill pill-sm rounded-full text-text-muted font-medium text-xs md:text-sm hover:text-foreground"
              >
                فريقنا
              </MagneticButton>
              <MagneticButton
                as="a"
                href="#faq"
                className="footer-glass-pill pill-sm rounded-full text-text-muted font-medium text-xs md:text-sm hover:text-foreground"
              >
                الأسئلة الشائعة
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="relative z-20 w-full pb-8 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-text-muted text-[10px] md:text-xs font-semibold tracking-widest uppercase order-2 md:order-1">
            © 2026 الفرسان للمقاولات الهندسية. جميع الحقوق محفوظة.
          </div>

          <div className="footer-glass-pill pill-sm rounded-full flex items-center gap-2 order-1 md:order-2 cursor-default border-border-color/50">
            <span className="text-text-muted text-[10px] md:text-xs font-bold uppercase tracking-widest">
              صُنع بـ
            </span>
            <span className="animate-heartbeat text-sm md:text-base text-primary">
              ❤
            </span>
            <span className="text-text-muted text-[10px] md:text-xs font-bold uppercase tracking-widest">
              بواسطة
            </span>
            <span className="text-foreground font-black text-xs md:text-sm tracking-normal mr-1">
              الفرسان
            </span>
          </div>

          <MagneticButton
            as="button"
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full footer-glass-pill flex items-center justify-center text-text-muted hover:text-foreground group order-3"
          >
            <svg
              className="w-5 h-5 transform group-hover:-translate-y-1.5 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 10l7-7m0 0l7 7m-7-7v18"
              ></path>
            </svg>
          </MagneticButton>
        </div>
      </footer>
    </div>
  )
}
