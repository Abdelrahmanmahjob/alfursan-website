"use client"

import React, { useRef, useEffect, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Minus } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const faqs = [
  {
    question: "كم تستغرق عملية التجديد الشامل للمنزل؟",
    answer:
      "تعتمد المدة على حجم المشروع ونطاق العمل. عادةً ما يستغرق التجديد الشامل من 3 إلى 6 أشهر، بينما المشاريع الأصغر قد تستغرق من 4 إلى 8 أسابيع. نقدم جدولاً زمنياً تفصيلياً عند بدء كل مشروع.",
  },
  {
    question: "هل تقدمون ضمان على أعمال التجديد؟",
    answer:
      "نعم، نقدم ضمان شامل يتراوح من سنة إلى 5 سنوات حسب نوع العمل. يشمل الضمان جميع أعمال البناء والتشطيبات والتمديدات الكهربائية والسباكة. كما نوفر خدمة صيانة دورية اختيارية.",
  },
  {
    question: "ما هي تكلفة الاستشارة الأولية؟",
    answer:
      "الاستشارة الأولية مجانية تماماً. يقوم فريقنا بزيارة الموقع وتقييم المشروع وتقديم عرض سعر تفصيلي وشفاف بدون أي التزامات. نؤمن بأن الشفافية هي أساس الثقة.",
  },
  {
    question: "هل يمكنني البقاء في المنزل أثناء التجديد؟",
    answer:
      "يعتمد ذلك على نطاق العمل. في التجديدات الجزئية، يمكنكم البقاء مع اتخاذ إجراءات السلامة اللازمة. في التجديدات الشاملة، ننصح بالانتقال المؤقت لضمان سلامتكم وسرعة الإنجاز.",
  },
  {
    question: "هل تتعاملون مع المشاريع التجارية أيضاً؟",
    answer:
      "بالطبع! نقدم خدماتنا للمشاريع السكنية والتجارية على حد سواء. لدينا خبرة واسعة في تجديد المكاتب والمحلات التجارية والمطاعم والفنادق بأعلى معايير الجودة.",
  },
  {
    question: "كيف أبدأ مشروع التجديد مع الفرسان؟",
    answer:
      "ببساطة تواصل معنا عبر الهاتف أو الواتساب أو البريد الإلكتروني. سنقوم بتحديد موعد لزيارة الموقع، ثم نقدم تصوراً أولياً وعرض سعر. بعد الموافقة، نبدأ التنفيذ فوراً وفق الجدول الزمني المتفق عليه.",
  },
]

function FAQItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: (typeof faqs)[0]
  index: number
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="border-b border-border-color/50 last:border-b-0"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-6 text-right group"
        aria-expanded={isOpen}
      >
        <span
          className={`text-base md:text-lg font-bold transition-colors duration-300 ${
            isOpen ? "text-primary" : "text-foreground group-hover:text-primary"
          }`}
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {faq.question}
        </span>
        <span
          className={`shrink-0 mr-4 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
            isOpen
              ? "bg-primary text-white rotate-0"
              : "bg-surface-lighter text-text-muted rotate-0"
          }`}
        >
          {isOpen ? (
            <Minus className="w-4 h-4" />
          ) : (
            <Plus className="w-4 h-4" />
          )}
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="text-text-muted text-sm md:text-base leading-relaxed pb-6 pr-0 pl-12">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const [openIndex, setOpenIndex] = useState<number | null>(0)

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
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="section-padding bg-surface relative"
    >
      <div className="site-container-narrow">
        {/* Heading */}
        <div ref={headingRef} className="text-center section-header-spacing">
          <div className="section-label-center">
            <div className="w-10 h-0.5 bg-primary" />
            <span className="text-primary text-sm font-bold tracking-wider">
              الأسئلة الشائعة
            </span>
            <div className="w-10 h-0.5 bg-primary" />
          </div>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-black leading-[1.1]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            أسئلة <span className="text-primary">شائعة</span> حول
            <br />
            خدمات التجديد
          </h2>
        </div>

        {/* FAQ List */}
        <div className="bg-surface-card border border-border-color rounded card-padding">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              faq={faq}
              index={index}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-stack-lg">
          <p className="text-text-muted text-sm mb-4">لم تجد إجابة سؤالك؟</p>
          <a
            href="tel:+966500000000"
            className="inline-flex items-center gap-2 text-primary text-sm font-bold hover:underline"
          >
            تواصل معنا مباشرة
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
