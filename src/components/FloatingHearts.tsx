import React, { useEffect, useState } from "react"
import ClickHeart from "./ClickHeart"

type HeartItem = { id: number; x: number; y: number }

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<HeartItem[]>([])
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setCursor({ x: e.clientX, y: e.clientY })
    }
    const onClick = (e: MouseEvent) => {
      const id = Date.now()
      const newHeart = { id, x: e.clientX, y: e.clientY }
      setHearts((h) => [...h, newHeart])
      setTimeout(() => {
        setHearts((h) => h.filter((item) => item.id !== id))
      }, 850)
    }
    window.addEventListener("mousemove", onMove)
    window.addEventListener("click", onClick)
    return () => {
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("click", onClick)
    }
  }, [])

  return (
    <>
      {cursor && (
        <div
          className="cursor-heart"
          style={{
            left: cursor.x,
            top: cursor.y
          }}
        >
          💕
        </div>
      )}
      {hearts.map((h) => (
        <ClickHeart key={h.id} x={h.x} y={h.y} />
      ))}
    </>
  )
}
