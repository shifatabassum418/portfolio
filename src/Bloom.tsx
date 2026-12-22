import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { isFine, isSmall, pointer, runCanvas, trackPointer } from './canvas'

// A lotus built from network nodes. Petals are meshes of connected points;
// signals travel along the links, and the pointer scatters nodes that then spring back.
interface P { x: number; y: number; z: number; ox: number; oy: number; oz: number; vx: number; vy: number; vz: number; layer: number }

function build(small: boolean) {
  const pts: P[] = []
  const edges: [number, number][] = []
  const layers = [
    { n: 9, L: 300, a: 0.25, off: 0 },
    { n: 11, L: 260, a: 0.55, off: 0.3 },
    { n: 13, L: 215, a: 0.85, off: 0.1 },
    { n: 15, L: 165, a: 1.15, off: 0.2 },
    { n: 9, L: 110, a: 1.4, off: 0 },
  ]
  const cols = small ? 3 : 5
  const rows = small ? 7 : 11
  layers.forEach((ly, li) => {
    for (let k = 0; k < ly.n; k++) {
      const phi = (k / ly.n) * Math.PI * 2 + ly.off
      const base = pts.length
      for (let r = 0; r < rows; r++) {
        const u = (r + 0.5) / rows
        const width = 0.34 * ly.L * Math.pow(Math.sin(Math.PI * Math.min(u * 1.05, 1)), 0.85)
        for (let c = 0; c < cols; c++) {
          const s = ((c / (cols - 1)) * 2 - 1) * width
          const rho = ly.L * u * Math.cos(ly.a)
          const y = ly.L * u * Math.sin(ly.a) + ly.L * 0.18 * u * u - 110
          pts.push({
            x: rho * Math.cos(phi) - s * Math.sin(phi),
            y,
            z: rho * Math.sin(phi) + s * Math.cos(phi),
            ox: 0, oy: 0, oz: 0, vx: 0, vy: 0, vz: 0, layer: li,
          })
          const i = base + r * cols + c
          if (c < cols - 1) edges.push([i, i + 1])
          if (r < rows - 1) edges.push([i, i + cols])
        }
      }
    }
  })
  return { pts, edges }
}

const FILL = ['#7a3ad8', '#9d4edd', '#b58cff', '#c4a5ff', '#e8dcff']

export default function Bloom() {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current!
    trackPointer()
    const fine = isFine()
    const { pts, edges } = build(isSmall())
    const sx = new Float32Array(pts.length)
    const sy = new Float32Array(pts.length)
    const sp = new Float32Array(pts.length)
    const TAU = Math.PI * 2
    const FOV = 900

    return runCanvas(canvas, (ctx, w, h, t) => {
      ctx.clearRect(0, 0, w, h)
      const S = Math.min(w, h) * 0.00135
      const cx = w * (w > 900 ? 0.62 : 0.5)
      const cy = h * 0.55
      const yaw = t * 0.12 + (fine ? pointer.x * 0.5 : 0)
      const pitch = 0.95 + (fine ? pointer.y * 0.12 : 0)
      const cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), spt = Math.sin(pitch)

      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(w, h) * 0.55)
      g.addColorStop(0, 'rgba(121,43,255,0.22)')
      g.addColorStop(1, 'rgba(121,43,255,0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i]
        const breath = 1 + 0.035 * Math.sin(t * 0.8 + p.layer)
        const x1 = (p.x * cyw - p.z * syw) * breath
        const z1 = (p.x * syw + p.z * cyw) * breath
        const y1 = p.y * breath * cp - z1 * spt
        const z2 = p.y * breath * spt + z1 * cp
        const per = FOV / (FOV + z2 + p.oz)
        const px = cx + (x1 + p.ox) * per * S
        const py = cy - (y1 + p.oy) * per * S
        sx[i] = px
        sy[i] = py
        sp[i] = per

        if (fine) {
          const dx = px - pointer.px
          const dy = py - pointer.py
          const d = Math.hypot(dx, dy)
          if (d < 140 && d > 0.1) {
            const f = (1 - d / 140) * 5
            p.vx += (dx / d) * f
            p.vy -= (dy / d) * f
            p.vz += (Math.random() - 0.5) * f
          }
        }
        p.vx += -p.ox * 0.035; p.vy += -p.oy * 0.035; p.vz += -p.oz * 0.035
        p.vx *= 0.9; p.vy *= 0.9; p.vz *= 0.9
        p.ox += p.vx; p.oy += p.vy; p.oz += p.vz
      }

      ctx.globalCompositeOperation = 'lighter'
      ctx.strokeStyle = 'rgba(157,78,221,0.14)'
      ctx.lineWidth = 1
      ctx.beginPath()
      for (const [a, b] of edges) {
        ctx.moveTo(sx[a], sy[a])
        ctx.lineTo(sx[b], sy[b])
      }
      ctx.stroke()

      for (let l = 0; l < FILL.length; l++) {
        ctx.fillStyle = FILL[l]
        ctx.globalAlpha = 0.55 + l * 0.09
        ctx.beginPath()
        for (let i = 0; i < pts.length; i++) {
          if (pts[i].layer !== l) continue
          const r = 1.1 * sp[i] * (1 + l * 0.12)
          ctx.moveTo(sx[i] + r, sy[i])
          ctx.arc(sx[i], sy[i], r, 0, TAU)
        }
        ctx.fill()
      }
      ctx.globalAlpha = 1

      // signals travelling along links
      ctx.fillStyle = '#43d9ff'
      for (let k = 0; k < 28; k++) {
        const speed = 0.35 + (k % 5) * 0.12
        const ph = t * speed + k * 0.37
        const cycle = Math.floor(ph)
        const e = edges[(k * 131 + cycle * 7919) % edges.length]
        const f = ph - cycle
        const x = sx[e[0]] + (sx[e[1]] - sx[e[0]]) * f
        const y = sy[e[0]] + (sy[e[1]] - sy[e[0]]) * f
        ctx.globalAlpha = Math.sin(f * Math.PI)
        ctx.beginPath()
        ctx.arc(x, y, 2.2, 0, TAU)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'source-over'
    }, !!reduce)
  }, [reduce])

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-70" />
}
