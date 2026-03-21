'use client'

import { useEffect, useRef, useState } from 'react'

export function ComingSoon() {
  const ref = useRef<HTMLParagraphElement>(null)
  const [shineStyle, setShineStyle] = useState<React.CSSProperties>({
    color: '#A1A1AA',
    opacity: 0.5,
  })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const el = ref.current
      if (!el) return

      const rect = el.getBoundingClientRect()
      const elCx = rect.left + rect.width / 2
      const elCy = rect.top + rect.height / 2

      // Angle from element center to mouse — this is the light direction
      const dx = e.clientX - elCx
      const dy = e.clientY - elCy
      const angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90

      // Intensity falls off with distance
      const dist = Math.sqrt(dx * dx + dy * dy)
      const intensity = Math.max(0, 1 - dist / 700)

      setShineStyle({
        backgroundImage: `linear-gradient(
          ${angle}deg,
          rgba(161,161,170,1) 0%,
          rgba(161,161,170,1) 30%,
          rgba(210,210,230,${0.2 + intensity * 0.5}) 44%,
          rgba(255,255,255,${intensity}) 50%,
          rgba(210,210,230,${0.2 + intensity * 0.5}) 56%,
          rgba(161,161,170,1) 70%,
          rgba(161,161,170,1) 100%
        )`,
        backgroundClip: 'text',
        WebkitBackgroundClip: 'text',
        color: 'transparent',
        opacity: 0.7 + intensity * 0.3,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <p
      ref={ref}
      style={{
        fontSize: 36,
        fontWeight: 700,
        letterSpacing: '8px',
        textTransform: 'uppercase',
        transition: 'opacity 0.15s ease',
        ...shineStyle,
      }}
    >
      Coming Soon
    </p>
  )
}
