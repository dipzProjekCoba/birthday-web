import React, { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const sample = [
  { title: "Pertama ketemu", text: "Di kafe kecil, senyummu mencuri hari." },
  { title: "Liburan bersama", text: "Matahari, tawa, dan kamu di sampingku." },
  { title: "Momen spesial", text: "Kopi di pagi hujan, hangatnya pelukanmu." }
]

export default function Memories() {
  const ref = useRef<HTMLDivElement | null>(null)

  useLayoutEffect(() => {
    const container = ref.current
    if (!container) return

    const items = container.querySelectorAll(".mem-item")
    gsap.fromTo(
      items,
      { y: 30, opacity: 0, scale: 0.98 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        stagger: 0.12,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <section id="memories" className="min-h-screen py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-romantic glow">Kenangan Kita</h2>
        <p className="mt-3 opacity-90">Beberapa momen yang selalu kurawat.</p>

        <div ref={ref} className="mt-10 grid md:grid-cols-3 gap-6">
          {sample.map((m, i) => (
            <div key={i} className="mem-item bg-white/5 p-6 rounded-2xl backdrop-blur-sm">
              <h3 className="font-semibold text-lg">{m.title}</h3>
              <p className="mt-2 text-sm opacity-90">{m.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
