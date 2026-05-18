import { gsap } from "gsap"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollToPlugin, ScrollTrigger)

const NAV_OFFSET = 88

export function scrollToSection(selector: string) {
  const target = document.querySelector(selector)
  if (!target) return

  gsap.to(window, {
    duration: 1.1,
    ease: "power3.inOut",
    scrollTo: { y: target, offsetY: NAV_OFFSET, autoKill: true },
    onComplete: () => ScrollTrigger.refresh(),
  })
}
