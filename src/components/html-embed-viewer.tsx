import { useEffect, useRef, useState } from 'react'

// The Archify embed stylesheet keeps 0.5rem padding around the SVG inside
// the iframe, around a 1px bordered frame here. A fixed aspect-ratio frame
// cannot absorb that fixed padding at every width: the padding is constant
// while the frame scales, so the iframe document ends up a few pixels
// taller than the frame (internal scroll, clipped bottom padding) on wide
// diagrams. Instead, measure the frame width and size the height to the
// exact content height: SVG height at the padded width, plus the padding
// and borders. width and height props are the SVG viewBox units.
const EMBED_PADDING = 16
const FRAME_BORDER = 2

export function HTMLEmbedViewer({ src, title, width, height }: { src: string; title: string; width?: number; height?: number }) {
  const [isFullscreen, setIsFullscreen] = useState(false)
  const frameRef = useRef<HTMLDivElement>(null)
  const [frameHeight, setFrameHeight] = useState<number | null>(null)
  const embedSrc = src.includes('embed=1') ? src : src.includes('?') ? `${src}&embed=1` : `${src}?embed=1`
  const fallbackAspect = width && height ? `${width} / ${height}` : undefined

  useEffect(() => {
    const el = frameRef.current
    if (!el || !width || !height) return
    const measure = () => {
      const contentWidth = el.clientWidth - FRAME_BORDER - EMBED_PADDING
      if (contentWidth > 0) {
        // +2 absorbs subpixel rounding between the measured frame and the
        // iframe document heights on tall diagrams.
        setFrameHeight(contentWidth * (height / width) + EMBED_PADDING + FRAME_BORDER + 2)
      }
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [width, height])

  if (isFullscreen) {
    return (
      <div className="fixed inset-0 z-[100] bg-black">
        <div className="flex items-center justify-between px-4 py-3 bg-neutral-900 border-b border-white/10">
          <span className="text-sm text-white/70">{title}</span>
          <button
            onClick={() => setIsFullscreen(false)}
            className="px-3 py-1 text-xs text-white/70 hover:text-white border border-white/20 rounded transition"
          >
            ✕ Close
          </button>
        </div>
        <iframe
          src={embedSrc}
          title={title}
          className="w-full h-[calc(100%-49px)] border-0"
        />
      </div>
    )
  }

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col gap-4">
      <div
        ref={frameRef}
        style={frameHeight ? { height: frameHeight } : { aspectRatio: fallbackAspect }}
        className="relative w-full bg-neutral-950 rounded-xl overflow-hidden border border-neutral-800 shadow-2xl"
      >
        <iframe
          src={embedSrc}
          title={title}
          className="absolute inset-0 w-full h-full border-0"
        />
      </div>
      <div className="flex justify-end">
        <button
          onClick={() => setIsFullscreen(true)}
          className="px-4 py-2 text-xs text-white/70 hover:text-white border border-white/20 rounded-lg bg-neutral-900 hover:bg-neutral-800 transition"
        >
          ⛶ Full Screen
        </button>
      </div>
    </div>
  )
}
