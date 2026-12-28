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

// Embed mode is a presentation frame: it hides the zoom dock and locks the
// document body, so there is no dock to drive and nowhere to scroll. That is
// right for the inline proof card, but fullscreen needs the ordinary page:
// the dock and the page scroll are what let a long diagram be panned and
// zoomed. Build the two URLs separately instead of reusing one.
const withEmbed = (url) =>
  url.includes('embed=1') ? url : url.includes('?') ? `${url}&embed=1` : `${url}?embed=1`

const withoutEmbed = (url) => {
  const [base, query] = url.split('?')
  if (!query) return base
  const params = query.split('&').filter((param) => param !== 'embed=1')
  return params.length > 0 ? `${base}?${params.join('&')}` : base
}

// Fullscreen uses the diagram's presentation stage: it keeps the zoom dock,
// fills the viewport instead of the site's 960px reading column, and fits the
// diagram inside the frame so it is never clipped at short heights. Plain
// mode (no query) measures 826px wide on a 1440 screen and runs the bottom
// of the diagram 29px below a 1280x800 frame.
const withParam = (url, key, value) => {
  const [base, query] = url.split('?')
  const params = (query ? query.split('&') : []).filter((param) => param && !param.startsWith(`${key}=`))
  params.push(`${key}=${value}`)
  return `${base}?${params.join('&')}`
}

export function HTMLEmbedViewer({ src, title, width, height }: { src: string; title: string; width?: number; height?: number }) {
  const [isFullscreen, setIsFullscreen] = useState(false)
  const frameRef = useRef<HTMLDivElement>(null)
  const [frameHeight, setFrameHeight] = useState<number | null>(null)
  const embedSrc = withEmbed(src)
  const fullscreenSrc = withParam(withoutEmbed(src), 'present', '1')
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
            className="min-h-11 min-w-11 px-3 py-1 text-xs text-white/70 hover:text-white border border-white/20 rounded transition"
          >
            ✕ Close
          </button>
        </div>
        <iframe
          src={fullscreenSrc}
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
          className="min-h-11 px-4 py-2 text-xs text-white/70 hover:text-white border border-white/20 rounded-lg bg-neutral-900 hover:bg-neutral-800 transition"
        >
          ⛶ Full Screen
        </button>
      </div>
    </div>
  )
}
