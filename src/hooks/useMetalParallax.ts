import { useEffect, useRef } from 'react'

export function useMetalParallax() {
  const textureRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const onMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth
      const y = e.clientY / window.innerHeight
      if (textureRef.current) {
        textureRef.current.style.transform = `translate(${x * 10}px, ${y * 10}px)`
      }
    }

    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return textureRef
}
