import { useEffect } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import avatar from './assets/avatar.png'

// The portfolio character. Follows the pointer on desktop, floats gently, and is still on touch or reduced motion.
export default function Avatar({ className = '', glow = true }: { className?: string; glow?: boolean }) {
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 70, damping: 16 })
  const sy = useSpring(my, { stiffness: 70, damping: 16 })
  const x = useTransform(sx, [-1, 1], [-12, 12])
  const y = useTransform(sy, [-1, 1], [-8, 8])
  const ry = useTransform(sx, [-1, 1], [-9, 9])
  const rx = useTransform(sy, [-1, 1], [6, -6])

  useEffect(() => {
    if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const on = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1)
      my.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('mousemove', on, { passive: true })
    return () => window.removeEventListener('mousemove', on)
  }, [reduce, mx, my])

  return (
    <div className={`relative [perspective:800px] ${className}`}>
      {glow && <div aria-hidden className="absolute inset-[8%] rounded-full bg-violet/40 blur-3xl" />}
      <div className={`drop-shadow-[0_18px_40px_rgba(121,43,255,.45)] ${reduce ? '' : 'animate-[float_6s_ease-in-out_infinite]'}`}>
        <motion.img
          src={avatar}
          alt="Illustration of Shifa in a lavender hijab"
          width={382}
          height={439}
          draggable={false}
          style={{ x, y, rotateX: rx, rotateY: ry, maskImage: 'linear-gradient(#000 88%, transparent)' }}
          whileHover={reduce ? undefined : { scale: 1.04 }}
          whileTap={reduce ? undefined : { scale: 0.98 }}
          className="relative mx-auto h-auto w-full select-none"
        />
      </div>
    </div>
  )
}
