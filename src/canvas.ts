// Shared helpers for the live canvas backgrounds.
export const pointer = { x: 0, y: 0, px: -9999, py: -9999 }
let attached = false

export function trackPointer() {
  if (attached) return
  attached = true
  window.addEventListener(
    'pointermove',
    (e) => {
      pointer.px = e.clientX
      pointer.py = e.clientY
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1
    },
    { passive: true },
  )
}

export const isFine = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches
export const isSmall = () => window.innerWidth < 768

export function runCanvas(
  canvas: HTMLCanvasElement,
  render: (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => void,
  still: boolean,
): () => void {
  const ctx = canvas.getContext('2d')!
  let w = 0
  let h = 0
  let raf = 0
  const start = performance.now()
  const fit = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    w = canvas.clientWidth
    h = canvas.clientHeight
    canvas.width = Math.max(1, Math.floor(w * dpr))
    canvas.height = Math.max(1, Math.floor(h * dpr))
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  const draw = (now: number) => render(ctx, w, h, Math.max(0, (now - start) / 1000))
  const loop = (now: number) => {
    if (!document.hidden) draw(now)
    raf = requestAnimationFrame(loop)
  }
  fit()
  const ro = new ResizeObserver(() => {
    fit()
    if (still) draw(start + 2500)
  })
  ro.observe(canvas)
  if (still) draw(start + 2500)
  else raf = requestAnimationFrame(loop)
  return () => {
    cancelAnimationFrame(raf)
    ro.disconnect()
  }
}
