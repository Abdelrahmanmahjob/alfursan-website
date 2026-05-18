import type { Metadata } from "next"
import { Cairo, Tajawal } from "next/font/google"
import "./globals.css"

const cairo = Cairo({
  subsets: ["arabic"],
  variable: "--font-sans",
})

const tajawal = Tajawal({
  subsets: ["arabic"],
  variable: "--font-heading",
  weight: ["300", "400", "500", "700", "800", "900"],
})

export const metadata: Metadata = {
  title: "الفرسان | للمقاولات الهندسية - تجديد يعيد تعريف الراحة",
  description:
    "شركة الفرسان للمقاولات الهندسية - نحن متخصصون في تحويل المنازل إلى منازل أحلامكم، مع سنوات من الخبرة في تجديد المنازل والتصميم الداخلي",
  keywords: "مقاولات, هندسة, تجديد, تصميم داخلي, بناء, ترميم, الفرسان",
  openGraph: {
    title: "الفرسان | للمقاولات الهندسية",
    description: "تجديد يعيد تعريف الراحة - خدمات تجديد المنازل المتقدمة",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${tajawal.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col grain-overlay">{children}</body>
    </html>
  )
}
