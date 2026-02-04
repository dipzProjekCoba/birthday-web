import { useEffect, useRef, useState } from "react"

export default function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const audio = new Audio("/music.mp3")
    audio.loop = true
    audio.volume = 0.22
    audioRef.current = audio

    return () => {
      audio.pause()
      audioRef.current = null
    }
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.play().catch(() => {})
    } else {
      audio.pause()
    }
  }, [playing])

  return (
    <div className="fixed top-4 right-4 z-50">
      <button
        onClick={() => setPlaying((p) => !p)}
        className="px-4 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur text-white hover:bg-white/20 transition"
        aria-pressed={playing}
      >
        {playing ? "🔊 Stop" : "🎵 Play"}
      </button>
    </div>
  )
}
