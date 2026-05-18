"use client"

import React, { useEffect, useRef } from "react"
import { gsap } from "gsap"

interface PageLoaderProps {
  onComplete: () => void
}

export default function PageLoader({ onComplete }: PageLoaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLParagraphElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches
    if (prefersReduced) {
      onComplete()
      return
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(overlayRef.current, {
            opacity: 0,
            duration: 0.6,
            ease: "power2.inOut",
            onComplete,
          })
        },
      })

      tl.fromTo(
        logoRef.current,
        { scale: 0.6, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.7, ease: "back.out(1.4)" },
      )
        .fromTo(
          textRef.current,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
          "-=0.3",
        )
        .fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.5, ease: "power3.inOut" },
          "-=0.2",
        )
        .fromTo(
          progressRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 1.2, ease: "power2.inOut" },
          "-=0.1",
        )
        .to(
          [logoRef.current, textRef.current, lineRef.current],
          {
            opacity: 0,
            y: -12,
            duration: 0.4,
            stagger: 0.06,
            ease: "power2.in",
          },
          "+=0.15",
        )
    })

    return () => ctx.revert()
  }, [onComplete])

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-200 flex flex-col items-center justify-center bg-background"
      aria-hidden
    >
      <div ref={logoRef} className="flex flex-col items-center gap-6">
        <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center glow-red">
          <span
            className="text-white font-black text-3xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            ف
          </span>
        </div>
        <p
          ref={textRef}
          className="text-sm font-bold tracking-[0.2em] text-text-secondary"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          الفرسان للمقاولات الهندسية
        </p>
        <div
          ref={lineRef}
          className="w-24 h-[2px] bg-primary origin-center"
          style={{ transformOrigin: "center" }}
        />
      </div>

      <div className="absolute bottom-[18%] left-1/2 -translate-x-1/2 w-48 h-[2px] bg-border-color rounded-full overflow-hidden">
        <div
          ref={progressRef}
          className="h-full w-full bg-primary origin-right"
          style={{ transformOrigin: "right" }}
        />
      </div>
    </div>
  )
}
