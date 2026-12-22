import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { isFine, isSmall, pointer, runCanvas, trackPointer } from './canvas'

// A "gravity well": data currents spiral down a funnel into the model at its core.
// Move the pointer to orbit the camera. Click to send a ripple across the surface.
export default function Funnel() {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current!
    trackPointer()
    const fine = isFine()
    const small = isSmall()
    const J = small ? 30 : 46
    const M = small ? 72 : 128
    const SP = 36
    const sx = new Float32Array(J * (M + 1))
    const sy = new Float32Array(J * (M + 1))
    const TAU = Math.PI * 2
    const FOV = 1100
    let clickAt = -1
    let rippleT0 = -999
    const onDown = () => { clickAt = 1 }
    window.addEventListener('pointerdown', onDown)

    const stop = runCanvas(canvas, (ctx, w, h, t) => {
      if (clickAt > 0) { rippleT0 = t; clickAt = -1 }
      ctx.clearRect(0, 0, w, h)
      const S = Math.min(w, h) * 0.0021
      const cx = w * 0.5
      const cy = h * 0.5
      const yaw = t * 0.05 + (fine ? pointer.x * 0.9 : 0)
      const pitch = 1.0 + (fine ? pointer.y * 0.25 : 0)
      const cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), spt = Math.sin(pitch)
      const rt = t - rippleT0

      const surface = (r: number, th: number) => {
        let y = -300 * Math.exp(-r / 120) + 7 * Math.sin(th * 3 + r * 0.03 - t * 1.2)
        if (rt > 0 && rt < 7) y += 26 * Math.sin((r - rt * 380) / 46) * Math.exp(-rt * 0.6) * Math.exp(-r / 520)
        return y
      }
      const project = (r: number, th: number, y: number) => {
        const x0 = r * Math.cos(th)
        const z0 = r * Math.sin(th)
        const x1 = x0 * cyw - z0 * syw
        const z1 = x0 * syw + z0 * cyw
        const y1 = y * cp - z1 * spt
        const z2 = y * spt + z1 * cp
        const per = FOV / (FOV + z2)
        return [cx + x1 * per * S, cy - y1 * per * S + h * 0.06, per] as const
      }

      for (let j = 0; j < J; j++) {
        const r = 24 + 520 * Math.pow(j / (J - 1), 1.8)
        for (let m = 0; m <= M; m++) {
          const th = (m / M) * TAU + t * 0.12 * (1 + 40 / r)
          const [x, y] = project(r, th, surface(r, th))
          sx[j * (M + 1) + m] = x
          sy[j * (M + 1) + m] = y
        }
      }

      const [gx, gy] = project(0, 0, -300)
      const glow = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.min(w, h) * 0.5)
      glow.addColorStop(0, 'rgba(157,78,221,0.35)')
      glow.addColorStop(0.4, 'rgba(121,43,255,0.10)')
      glow.addColorStop(1, 'rgba(121,43,255,0)')
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, w, h)

      ctx.globalCompositeOperation = 'lighter'
      ctx.lineWidth = 1
      for (let j = 0; j < J; j++) {
        const s = j / (J - 1)
        const a = 0.1 + 0.5 * Math.pow(1 - s, 2)
        const rr = Math.round(121 + (196 - 121) * (1 - s))
        const gg = Math.round(43 + (165 - 43) * (1 - s))
        ctx.strokeStyle = `rgba(${rr},${gg},255,${a})`
        ctx.beginPath()
        for (let m = 0; m <= M; m++) {
          const i = j * (M + 1) + m
          if (m === 0) ctx.moveTo(sx[i], sy[i])
          else ctx.lineTo(sx[i], sy[i])
        }
        ctx.stroke()
      }
      ctx.strokeStyle = 'rgba(157,78,221,0.12)'
      ctx.beginPath()
      for (let m = 0; m < M; m += Math.round(M / SP)) {
        for (let j = 0; j < J; j++) {
          const i = j * (M + 1) + m
          if (j === 0) ctx.moveTo(sx[i], sy[i])
          else ctx.lineTo(sx[i], sy[i])
        }
      }
      ctx.stroke()

      // data flowing inward
      ctx.fillStyle = '#43d9ff'
      for (let k = 0; k < 90; k++) {
        const f = (t * (0.06 + (k % 7) * 0.012) + k * 0.137) % 1
        const r = 24 + 520 * Math.pow(1 - f, 1.8)
        const th = k * 2.39996 + f * 5 + t * 0.12 * (1 + 40 / r)
        const [x, y, per] = project(r, th, surface(r, th) + 4)
        ctx.globalAlpha = Math.min(1, f * 4) * (1 - f * 0.3)
        ctx.beginPath()
        ctx.arc(x, y, 1.5 * per + 0.6, 0, TAU)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'source-over'
    }, !!reduce)

    return () => { stop(); window.removeEventListener('pointerdown', onDown) }
  }, [reduce])

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-80" />
}
