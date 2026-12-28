import { useEffect, useRef, useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import PageLayout from '../components/PageLayout'
import { getProject, getNextProject, getPreviousProject, getCategoryBySlug, getCategoryById, getAiProject, getProducts } from '../data/portfolio'
import { ArrowLeft, ArrowRight, ExternalLink, X } from 'lucide-react'
import { PDFDeckViewer } from '../components/pdf-deck-viewer'
import AiProjectDetail from '../components/ai-project-detail'

type LightboxImage = { src: string; alt: string }

// Alt text names the project and its design discipline on every image.
const DISCIPLINE_BY_CATEGORY: Record<string, string> = {
  'brand-identity': 'brand identity',
  presentation: 'presentation design',
  'social-media': 'social media design',
  websites: 'website design',
}

const disciplineOf = (category: string): string =>
  DISCIPLINE_BY_CATEGORY[category] ?? 'design'

// Editorial posters stack: a centered column where each asset is capped at
// max-w-2xl, except wide strips (natural aspect wider than 2.5 to 1, or a
// strip/banner filename) which span the full content width at max-w-6xl.
function EditorialMediaItem({ src, alt, onOpen }: { src: string; alt: string; onOpen: (src: string, alt: string) => void }) {
  const [wide, setWide] = useState(() => /strip|banner/i.test(src))
  return (
    <figure className={wide ? 'w-full max-w-6xl' : 'w-full max-w-2xl'}>
      <div className="overflow-hidden rounded-xl bg-neutral-950 border border-neutral-800">
        <button
          type="button"
          onClick={() => onOpen(src, alt)}
          className="block w-full cursor-zoom-in text-left"
          aria-label={`View larger image: ${alt}`}
        >
          <img
            src={src}
            alt={alt}
            className="block h-auto w-full"
            onLoad={(e) => {
              const { naturalWidth, naturalHeight } = e.currentTarget
              if (naturalHeight > 0 && naturalWidth / naturalHeight > 2.5) setWide(true)
            }}
          />
        </button>
      </div>
    </figure>
  )
}

export default function ProjectDetailPage() {
  const { category, slug } = useParams<{ category: string; slug: string }>()
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null)
  const lightboxRef = useRef<HTMLDialogElement>(null)

  // Retired slugs still resolve: send the visitor to the current entry, no dead end.
  const LEGACY_SLUGS: Record<string, string> = {
    'orio-operations': 'operations-marketing-plugin',
  }
  const legacyTarget = category === 'ai' ? LEGACY_SLUGS[slug || ''] : undefined

  // Lightbox: a native <dialog> gives the focus trap and inert background for
  // free; Escape closes it and body scroll stays locked while it is open.
  useEffect(() => {
    const dialog = lightboxRef.current
    if (!dialog) return
    if (lightbox) {
      if (!dialog.open) {
        dialog.showModal()
        dialog
          .querySelector<HTMLButtonElement>('button[aria-label="Close image viewer"]')
          ?.focus()
      }
      const previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = previousOverflow
        if (dialog.open) dialog.close()
      }
    }
    if (dialog.open) dialog.close()
  }, [lightbox])

  if (legacyTarget) {
    return <Navigate to={`/projects/${category}/${legacyTarget}`} replace />
  }

  if (category === 'ai' || category === 'products') {
    const catalogue = category === 'products' ? getProducts() : undefined
    const aiProject = category === 'products'
      ? catalogue?.find((p) => p.slug === slug)
      : getAiProject(slug || '')
    // Unknown slug: send the visitor to the matching index, not a dead end.
    if (!aiProject) {
      return <Navigate to={category === 'products' ? '/projects/products' : '/projects/ai'} replace />
    }
    return <AiProjectDetail key={aiProject.slug} project={aiProject} categorySlug={category} catalogue={catalogue} />
  }

  const project = getProject(category || '', slug || '')
  const next = project ? getNextProject(project) : null
  const prev = project ? getPreviousProject(project) : null

  // Unknown category or slug: send the visitor to the work index, not a dead end.
  if (!project) return <Navigate to="/projects" replace />

  const categoryInfo = getCategoryBySlug(category || '') || getCategoryById(project.category)
  const categorySlug = categoryInfo?.slug || category || project.category
  const categoryTitle = categoryInfo?.title || project.category.replace(/-/g, ' ')

  const isPdf = project.mediaTypes.includes('pdf')
  const isEditorialPosters = project.slug === 'editorial-posters'
  const isWebsites = categorySlug === 'websites' || project.category === 'websites'
  const isGrc = project.slug === 'grc'

  const openLightbox = (src: string, alt: string) => setLightbox({ src, alt })

  const mediaZoomButton = (src: string, alt: string) => (
    <button
      type="button"
      onClick={() => openLightbox(src, alt)}
      className="block w-full cursor-zoom-in text-left"
      aria-label={`View larger image: ${alt}`}
    >
      <img src={src} alt={alt} className="block h-auto w-full" />
    </button>
  )

  const mediaCard = (src: string, alt: string) => (
    <div className="overflow-hidden rounded-xl bg-neutral-950 border border-neutral-800">
      {mediaZoomButton(src, alt)}
    </div>
  )

  const sequenceLabel = (index: number) => (
    <p className="mb-2 font-mono text-xs tracking-widest text-white/60">
      {String(index + 1).padStart(2, '0')}
    </p>
  )

  // GRC: the widest asset is the last media item (the evolution sheet) and
  // spans the full content width below the three version cards, instead of
  // sitting under card 3. Measured file aspects: versions 1 to 3 are each
  // 1440x900 (1.6 to 1) and the sheet is 1400x241 (5.81 to 1).
  const grcRowItems = isGrc && project.media.length > 3 ? project.media.slice(0, -1) : project.media
  const grcStrip = isGrc && project.media.length > 3 ? project.media[project.media.length - 1] : null

  return (
    <PageLayout>
      <div className="max-w-7xl mx-auto">
        <Link to={`/projects/${categorySlug}`} className="text-sm text-white/50 hover:text-white transition-colors mb-8 inline-flex items-center py-1.5 min-h-11">
          ← Back to {categoryTitle}
        </Link>

        {/* Hero section. PDF pages give the extra space to the deck so the
            first slide and pager can fit the first viewport. */}
        <div className={isPdf ? 'mb-8' : 'mb-12'}>
          <p className="font-mono text-xs uppercase tracking-widest text-white/50 mb-4">
            {project.eyebrow}
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-wide uppercase font-normal leading-[0.9] mb-4">
            {project.title}
          </h1>
          {project.client && (
            <p className="text-lg text-white/60">{project.client}</p>
          )}
          <p className="text-lg text-white/70 mt-4 max-w-2xl">{project.lede}</p>
        </div>

        {/* Linked site preview: front page visible, click opens the linked site */}
        {project.liveUrl && project.liveFront && (
          <div className="mb-12">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-xl overflow-hidden bg-neutral-950 border border-neutral-800 hover:border-white/30 transition-colors"
            >
              <div className="overflow-hidden">
                <img
                  src={project.liveFront}
                  alt={`${project.title} ${disciplineOf(project.category)} front page. Click to open the linked site`}
                  className="w-full h-auto object-cover object-top aspect-[16/10] group-hover:scale-[1.01] transition-transform duration-500"
                />
              </div>
              <div className="flex items-center justify-between px-5 py-4">
                <span className="text-sm text-white/60">Front page. Click to open the linked site</span>
                <span className="flex items-center gap-2 text-sm text-white group-hover:text-red-400 transition-colors">
                  Visit site <ExternalLink className="w-4 h-4" />
                </span>
              </div>
            </a>
            {project.liveUrls && project.liveUrls.length > 0 && (
              <div className="flex flex-wrap gap-3 mt-4">
                {project.liveUrls.map((v) => (
                  <a
                    key={v.url}
                    href={v.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-11 flex items-center gap-2 px-4 py-2 text-sm text-white/70 hover:text-white border border-white/20 hover:border-white/40 rounded-lg bg-neutral-900 hover:bg-neutral-800 transition"
                  >
                    {v.label} <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Media rendering */}
        {isPdf ? (
          <PDFDeckViewer
            slides={project.media.map((src, i) => ({ id: i, image: src, alt: `${project.title} ${disciplineOf(project.category)} slide ${i + 1}` }))}
            ratio={project.pdfRatio || '16/9'}
          />
        ) : isEditorialPosters ? (
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6">
            {project.media.map((src, i) => (
              <EditorialMediaItem
                key={i}
                src={src}
                alt={`${project.title} ${disciplineOf(project.category)} page ${i + 1}`}
                onOpen={openLightbox}
              />
            ))}
          </div>
        ) : isWebsites && isGrc ? (
          <div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {grcRowItems.map((src, i) => (
                <div key={i}>
                  {sequenceLabel(i)}
                  {mediaCard(src, `${project.title} ${disciplineOf(project.category)} page ${i + 1}`)}
                </div>
              ))}
            </div>
            {grcStrip && (
              <div className="mt-6">
                {sequenceLabel(grcRowItems.length)}
                {mediaCard(grcStrip, `${project.title} page ${grcRowItems.length + 1}`)}
              </div>
            )}
          </div>
        ) : isWebsites ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
            {project.media.map((src, i) => (
              <div key={i} className="mb-6 break-inside-avoid">
                {sequenceLabel(i)}
                {mediaCard(src, `${project.title} ${disciplineOf(project.category)} page ${i + 1}`)}
              </div>
            ))}
          </div>
        ) : project.media.length === 2 ? (
          <div className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
            {project.media.map((src, i) => (
              <div key={i}>
                {mediaCard(src, `${project.title} ${disciplineOf(project.category)} page ${i + 1}`)}
              </div>
            ))}
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
            {project.media.map((src, i) => (
              <div key={i} className="mb-6 break-inside-avoid">
                {mediaCard(src, `${project.title} ${disciplineOf(project.category)} page ${i + 1}`)}
              </div>
            ))}
          </div>
        )}

        {/* What was delivered and What to look at */}
        <div className="mt-12 space-y-8">
          <section className="rounded-xl border border-neutral-800 bg-neutral-900/40">
            <h2 className="text-sm font-semibold text-white/90 uppercase tracking-wide px-5 py-3 border-b border-neutral-800">
              What was delivered
            </h2>
            <p className="text-sm text-white/70 leading-relaxed px-5 pb-5">
              {project.facts}
            </p>
          </section>

          <section className="rounded-xl border border-neutral-800 bg-neutral-900/40">
            <h2 className="text-sm font-semibold text-white/90 uppercase tracking-wide px-5 py-3 border-b border-neutral-800">
              What to look at
            </h2>
            <p className="text-sm text-white/70 leading-relaxed px-5 pb-5">
              {project.look}
            </p>
          </section>
        </div>

        {/* Prev/Next navigation */}
        <div className="mt-16 flex items-center justify-between border-t border-neutral-800 pt-8">
          {prev ? (
            <Link
              to={`/projects/${categorySlug}/${prev.slug}`}
              className="flex items-center gap-3 text-white/60 hover:text-white transition-colors min-h-11"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm uppercase tracking-wide">{prev.title}</span>
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link
              to={`/projects/${categorySlug}/${next.slug}`}
              className="flex items-center gap-3 text-white/60 hover:text-white transition-colors min-h-11"
            >
              <span className="text-sm uppercase tracking-wide">{next.title}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>

      {/* Shared lightbox for media grid images: click a grid image to open it
          in a native modal dialog. The dialog supplies the focus trap and inert
          background; backdrop click, the close button and Escape all close it. */}
      <dialog
        ref={lightboxRef}
        aria-label="Image viewer"
        className="fixed inset-0 m-0 h-dvh w-full max-w-none max-h-none bg-black/95 p-4 open:flex items-center justify-center"
        onClick={(e) => {
          if (e.target === e.currentTarget) setLightbox(null)
        }}
        onClose={() => setLightbox(null)}
        onKeyDown={(event) => {
          if (event.key !== 'Tab') return
          const dialog = event.currentTarget
          const focusables = [...dialog.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )].filter((el) => el.getClientRects().length > 0)
          if (focusables.length === 0) return
          const first = focusables[0]
          const last = focusables[focusables.length - 1]
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault()
            last.focus()
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault()
            first.focus()
          }
        }}
      >
        <button
          type="button"
          onClick={() => setLightbox(null)}
          aria-label="Close image viewer"
          className="absolute right-4 top-4 z-10 min-h-11 min-w-11 rounded-full border border-white/25 bg-neutral-900 p-2.5 text-white transition hover:bg-neutral-800"
        >
          <X className="h-6 w-6" />
        </button>
        {lightbox && (
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="max-h-[calc(100dvh-2rem)] w-auto max-w-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        )}
      </dialog>
    </PageLayout>
  )
}
