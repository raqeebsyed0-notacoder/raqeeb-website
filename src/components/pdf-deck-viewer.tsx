import { useEffect, useState, type CSSProperties } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export type Slide = {
  id: string | number
  image: string
  alt?: string
}

export type PDFDeckViewerProps = {
  slides: Slide[]
  ratio?: string // e.g. "16/9", "1920/1289", "4/3"
}

export function PDFDeckViewer({ slides, ratio = "16/9" }: PDFDeckViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const prev = () => setCurrentIndex((i) => (i === 0 ? slides.length - 1 : i - 1))
  const next = () => setCurrentIndex((i) => (i === slides.length - 1 ? 0 : i + 1))

  // Keep the existing prev/next semantics available from the keyboard.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') setCurrentIndex((i) => (i === 0 ? slides.length - 1 : i - 1))
      if (e.key === 'ArrowRight') setCurrentIndex((i) => (i === slides.length - 1 ? 0 : i + 1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [slides.length])

  if (!slides.length) return null

  const [ratioW, ratioH] = ratio.split('/').map(Number)
  const ratioNum = ratioW && ratioH ? ratioW / ratioH : 16 / 9

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col gap-4">
      {/*
        Stage height is capped against the viewport so the whole slide and
        the pager row below it fit the first viewport. On large screens the
        stage width is also capped to (available height x slide ratio), so
        the stage keeps the slide ratio exactly and the slide is contained
        whole with no letterboxing. Worst case desktop header plus intro
        block is about 510px, so 580px of allowance leaves the 340px stage
        (at a 900px viewport) plus pager inside 900px. On mobile the natural
        aspect height already fits under the cap, which only acts as a guard
        for tall titles and taller ratios.
      */}
      <div
        className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 shadow-2xl max-h-[calc(100dvh-560px)] lg:max-h-[calc(100dvh-580px)] lg:max-w-[min(72rem,calc((100dvh-580px)*var(--stage-ratio)))]"
        style={{ aspectRatio: ratio, '--stage-ratio': ratioNum } as CSSProperties}
      >
        <img
          src={slides[currentIndex].image}
          alt={slides[currentIndex].alt || `Page ${currentIndex + 1}`}
          className="h-full w-full object-contain"
        />
      </div>

      <div className="flex items-center justify-between px-2 text-sm text-neutral-400">
        <span className="font-mono">
          Page {String(currentIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
        </span>

        <div className="flex items-center gap-2">
          <button
            onClick={prev}
            className="min-h-11 min-w-11 p-2 rounded-lg bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 text-white transition"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            className="min-h-11 min-w-11 p-2 rounded-lg bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 text-white transition"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
