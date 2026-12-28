import { useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import PageLayout from '../components/PageLayout'
import { getAiProjects, getCategory, getProducts, getProjectsByCategory, presentationProjectCount, socialProjectCount } from '../data/portfolio'
import type { SqueezeSlide } from '../components/ui/carousel-squeeze'
import SqueezeCarousel from '../components/ui/carousel-squeeze'
import { HTMLEmbedViewer } from '../components/html-embed-viewer'

// Alt text names the project and its discipline on every image a category page shows.
const DISCIPLINE_BY_CATEGORY: Record<string, string> = {
  'brand-identity': 'brand identity',
  presentation: 'presentation design',
  'social-media': 'social media design',
  websites: 'website design',
}

const disciplineOf = (category: string): string =>
  DISCIPLINE_BY_CATEGORY[category] ?? 'design'

export default function CategoryPage() {
  const { category } = useParams<{ category: string }>()
  const cat = getCategory(category || '')
  const [activeAiIndex, setActiveAiIndex] = useState(0)
  const [activeDesignIndex, setActiveDesignIndex] = useState(0)
  const [activeProductIndex, setActiveProductIndex] = useState(0)
  const [hubViewerOpen, setHubViewerOpen] = useState(false)

  if (!cat) {
    // An unknown category is a mistyped address, not a dead end: send the
    // visitor to the work index instead of a near-empty page.
    return <Navigate to="/projects" replace />
  }



  const isAi = category === 'ai'
  const isProducts = category === 'products'
  const aiProjectsList = getAiProjects()
  const productList = getProducts()

  // AI slides derive from L1 data: native ratio from architectureWidth and
  // architectureHeight per project, rendered contain on the fixed AI stage.
  const aiSlides: SqueezeSlide[] = aiProjectsList.map((p) => ({
    id: p.id,
    slug: p.slug,
    image: p.architecture,
    title: p.title,
    subtitle: p.role,
    aspectRatio: `${p.architectureWidth} / ${p.architectureHeight}`,
    objectFit: 'contain',
  }))

  const productSlides: SqueezeSlide[] = productList.map((p) => ({
    id: p.id,
    slug: p.slug,
    image: p.architecture,
    title: p.title,
    subtitle: p.role,
    aspectRatio: `${p.architectureWidth} / ${p.architectureHeight}`,
    objectFit: 'contain',
  }))

  const activeAiProject = aiProjectsList[activeAiIndex] ?? aiProjectsList[0]
  const activeProduct = productList[activeProductIndex] ?? productList[0]
  const activePrimaryLink = activeAiProject?.links.find((link) => link.type === 'diagram') ?? activeAiProject?.links[0]

  const aiStatusCounts = {
    Running: aiProjectsList.filter((p) => p.status === 'Running').length,
    Pilot: aiProjectsList.filter((p) => p.status === 'Pilot').length,
    Paused: aiProjectsList.filter((p) => p.status === 'Paused').length,
  }

  const productStatusCounts = {
    Live: productList.filter((p) => p.status === 'Live').length,
    Pilot: productList.filter((p) => p.status === 'Pilot').length,
    Prototype: productList.filter((p) => p.status === 'Prototype').length,
  }

  const aiGroups: { label: string; slugs: string[] }[] = [
    { label: 'Control plane', slugs: ['agent-fleet', 'approval-inbox'] },
    { label: 'Products', slugs: ['leadjin-portal', 'operations-marketing-plugin'] },
    { label: 'Platform', slugs: ['skills-library', 'hermes-engine', 'paperclip-plugin'] },
    { label: 'Paused', slugs: ['automations'] },
  ]

  const aiCapabilities: string[] = [
    'Agent fleet and role design',
    'Reusable skill libraries',
    'Human approval layers',
    'Runtime configuration and model routing',
    'Operations console design and reconciliation logic',
    'Lead discovery and verification pipelines',
    'Board integration',
    'Scheduled workflow design with failure triage (Paused)',
  ]

  const aiChoosingAid: { question: string; systems: string }[] = [
    { question: 'Technical depth and system architecture', systems: 'Agent Fleet plus Approval Inbox' },
    { question: 'Lead generation', systems: 'Leadjin' },
    { question: 'Operations teams and customer work', systems: 'Operations & Marketing plugin' },
    { question: 'Reliability and verification', systems: 'Operations & Marketing exception handling and Leadjin provenance' },
    { question: 'Automation and integration', systems: 'Paperclip Plugin, and Automations (Paused, nothing running on a schedule today)' },
  ]

  // Design slides derive from L1 slide fields on every project (D21).
  // The Euphoria website slide ratio comes from its slideAspectRatio data
  // field (D14), with no hard-coded value in this file.
  const designProjects = isAi ? [] : getProjectsByCategory(category || '')
  const designSlides: SqueezeSlide[] = designProjects.map((p) => ({
    id: p.id,
    slug: p.slug,
    image: p.slideImage,
    title: p.title,
    subtitle: p.slideSubtitle,
    aspectRatio: p.slideAspectRatio,
    objectFit: p.slideObjectFit,
  }))

  const activeDesignProject = designProjects[activeDesignIndex] ?? designProjects[0]

  const designHubs: Record<string, {
    hero: string
    groups: { label: string; slugs: string[] }[]
    leadSlug?: string
    capabilities: string[]
    process: string
    cta: string
  }> = {
    'brand-identity': {
      hero: 'Brand identity is a system, not a logo file. A mark, a palette, a type scale, and the written rules that keep them consistent once your team starts using them.',
      groups: [
        { label: 'Featured work', slugs: ['buyology', 'euphoria-experiences-brand'] },
      ],
      capabilities: [
        'Logo and wordmark construction',
        'Colour palette',
        'Type pairing and type scale',
        'Layout system',
        'Application examples',
        'Full identity document as the deliverable, not a logo file',
      ],
      process: 'Diagnose the business and audience, define the system on one page (input, decision, output, owner), then design the system before production. The rules keep the system consistent once the client team touches them.',
      cta: 'Two identities shipped so far: one full identity document and one wordmark with a supporting layout system. If your team needs rules it can actually follow, tell me who applies the identity and where it breaks today.',
    },
    'presentation-design': {
      hero: 'A presentation carries a decision. The design job is to make the argument visible in the order the audience needs it, and to build slides that survive being read aloud, projected, or left behind as a document.',
      groups: [
        { label: 'Proposals', slugs: ['blaize', 'chashmawala', 'stage-nine', 'trillium'] },
        { label: 'Event presentations', slugs: ['flowserve', 'jalal'] },
        { label: 'Corporate documents', slugs: ['shafa-al-shams', 'white-graphics-brochure'] },
      ],
      capabilities: [
        'Technical proposal layout systems',
        'Event presentation design for projection',
        'Brand proposal design',
        'Corporate brochure layout',
        'Reading order and argument structure across long documents',
        'Leave-behind documents that still read clearly after the meeting',
      ],
      process: 'Define the decision, the audience order and what must stay legible at distance, then design the system around evidence before argument where technical content is involved.',
      cta: `${presentationProjectCount} presentation projects, from a 4-page deck to a 40-page corporate brochure, including a 26-page technical proposal. Tell me the decision the deck has to carry and who reads it in the room.`,
    },
    'social-media': {
      hero: `Campaign creative is a constraint problem: one message, one product, one grid, and a brand that must stay recognisable after the fourth asset. ${socialProjectCount} campaigns kept as sets rather than singles.`,
      groups: [
        { label: 'Campaign sets', slugs: ['arata', 'dot-and-key', 'euphoria-campaign', 'learnbay', 'new-herbs', 'nirmalaya', 'organic-b', 'rustic-art', 'satthwa', 'ustraa', 'editorial-posters'] },
      ],
      leadSlug: 'arata',
      capabilities: [
        'Campaign set design',
        'One message carried across formats and crops',
        'Grid discipline for feed, story and square',
        'Brand consistency across a set',
        'Editorial poster design',
      ],
      process: 'Constraint first (message, product, grid), then the set, never singles.',
      cta: 'Tell me the product, the one message, and where the set has to survive. Sets that hold together are the deliverable.',
    },
    websites: {
      hero: 'Website work here is design and layout direction: structure, hierarchy and the visual system a build team can implement.',
      groups: [
        { label: 'Website design and layout', slugs: ['euphoria-website', 'grc', 'marsa-atelier', 'najd-sands', 'bluefield-glass', 'ajdan-presentation'] },
      ],
      leadSlug: 'euphoria-website',
      capabilities: [
        'Positioning and page structure',
        'Information hierarchy',
        'Visual system and layout direction',
        'Desktop scale captures for build handover',
        'Iteration across versions where a project evolves',
      ],
      process: 'Structure and hierarchy before visuals: define the page job on one page, then design the system before build. What a visitor concludes in five seconds is the first screen test.',
      cta: 'If a build team needs structure, hierarchy and a visual system it can implement, tell me the pages, the audience, and what the first screen must prove.',
    },
  }
  const designHub = isAi ? undefined : designHubs[category || '']
  const designLead = designHub?.leadSlug
    ? designProjects.find((p) => p.slug === designHub.leadSlug)
    : undefined

  const slides = isAi ? aiSlides : isProducts ? productSlides : designSlides
  const onSlideChange = isAi
    ? setActiveAiIndex
    : isProducts
      ? setActiveProductIndex
      : setActiveDesignIndex

  const label =
    category === 'brand-identity' ? 'Brand Identity Gallery' :
    category === 'presentation-design' ? 'Presentation Design Gallery' :
    category === 'social-media' ? 'Social Media Design Gallery' :
    category === 'websites' ? 'Web & UI Design Gallery' :
    category === 'ai' ? `${cat.title} Gallery` :
    undefined

  return (
    <PageLayout>
      <div className="max-w-7xl mx-auto">
        <Link to="/projects" className="text-sm text-white/50 hover:text-white transition-colors mb-8 inline-flex items-center py-1.5">
          ← All Projects
        </Link>

        <h1 className="text-4xl sm:text-5xl md:text-6xl tracking-wide uppercase font-normal leading-[0.9] mb-4">
          {cat.title}
        </h1>
        <p className="text-lg text-white/70 mt-4 mb-12 max-w-2xl">
          {isAi
            ? 'Systems I designed and built, with status stated per system below. Each one starts from a business problem, not from a model: who does the work now, what it costs, and what a machine can honestly take over.'
            : designHub
              ? designHub.hero
              : cat.lede}
        </p>
        {isAi && (
          <p className="text-sm text-white/60 -mt-8 mb-12 max-w-2xl">
            {`${aiStatusCounts.Running} Running, ${aiStatusCounts.Pilot} Pilot, ${aiStatusCounts.Paused} Paused. Automations is Paused, with nothing running on a schedule today.`}
          </p>
        )}

        {slides.length > 0 && (
          <div className="lg:-mx-8 xl:-mx-13">
            <SqueezeCarousel
              slides={slides}
              height={400}
              gap={16}
              slatWidth={10}
              radius={8}
              controls={true}
              label={label}
              categorySlug={category}
              onActiveSlideChange={onSlideChange}
            />
          </div>
        )}

        {isAi && activePrimaryLink && (
          <div className="mx-auto mt-4 w-full max-w-6xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setHubViewerOpen((open) => !open)}
                aria-expanded={hubViewerOpen}
                className="rounded-lg border border-neutral-800 bg-neutral-950 px-4 py-2 text-xs text-white/80 hover:bg-neutral-900 transition-colors"
              >
                {hubViewerOpen ? 'Hide interactive viewer' : 'Open interactive viewer'}
              </button>
              <a
                href={activePrimaryLink.url}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-white/60 hover:text-white transition-colors underline underline-offset-4"
              >
                Open diagram full page
              </a>
            </div>
            {hubViewerOpen && (
              <div className="mt-4">
                <HTMLEmbedViewer
                  key={activePrimaryLink.url}
                  src={activePrimaryLink.url}
                  title={activePrimaryLink.label}
                  width={activePrimaryLink.width}
                  height={activePrimaryLink.height}
                />
              </div>
            )}
          </div>
        )}

        {category === 'websites' && slides.length > 0 && activeDesignProject && (
          <p className="mt-8 text-sm text-white/60">
            <span className="text-white/90">{activeDesignProject.title}</span>
            {activeDesignProject.slideSubtitle ? ` · ${activeDesignProject.slideSubtitle}` : null}
          </p>
        )}

        {cat.note && category !== 'products' && (
          <p className="mt-8 text-sm text-white/50">{cat.note}</p>
        )}

        {isProducts && (
          <p className="mt-8 text-sm text-white/60">
            {`${productStatusCounts.Live} live, ${productStatusCounts.Pilot} pilot, ${productStatusCounts.Prototype} prototype. Each page separates current capability from roadmap.`}
          </p>
        )}

        {isProducts && activeProduct && (
          <p className="mt-2 text-sm text-white/60">
            Showing <span className="text-white/90">{activeProduct.title}</span> · {activeProduct.status}
          </p>
        )}

        {isProducts && (
          <>
            <section className="mt-12">
              <h2 className="text-xs uppercase tracking-widest text-white/60 mb-4">
                Products
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {productList.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/projects/products/${p.slug}`}
                    className="group flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#0a0a0a] transition-all hover:border-white/30 hover:bg-neutral-950"
                  >
                    <div className="aspect-video overflow-hidden bg-[#090f20]">
                      <img
                        src={p.architectureCard}
                        alt={`${p.title} in-house product interface`}
                        className="h-full w-full object-contain"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-lg font-semibold text-white group-hover:text-red-400 transition-colors">
                          {p.title}
                        </h3>
                        <span className="text-[10px] uppercase tracking-widest text-white/50 border border-white/10 rounded px-2 py-0.5">
                          {p.status}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-white/70">{p.role}</p>
                      <p className="mt-2 text-sm text-white/70">{p.summary}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            <section className="mt-12">
              <h2 className="text-xs uppercase tracking-widest text-white/60 mb-4">
                Current vs roadmap
              </h2>
              <div className="grid grid-cols-1 gap-4">
                {productList.map((p) => (
                  <div key={p.id} className="rounded-xl border border-neutral-800 bg-neutral-950 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <h3 className="text-sm font-semibold text-white">
                        {p.title} <span className="text-white/40">· {p.status}</span>
                      </h3>
                      <Link
                        to={`/projects/products/${p.slug}`}
                        className="text-xs text-white/60 hover:text-white underline underline-offset-4"
                      >
                        Open page →
                      </Link>
                    </div>
                    <p className="text-sm text-white/70 leading-relaxed">{p.limits}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-12">
              <h2 className="text-xs uppercase tracking-widest text-white/60 mb-4">
                Start a product conversation
              </h2>
              <p className="text-sm text-white/70 max-w-3xl mb-6">
                If one of these is close to a problem you have, tell me the workflow and what happens today. I will say plainly what the product can do and what it cannot.
              </p>
              <a
                href="mailto:raqeebsyed0@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm tracking-wide uppercase bg-white text-black hover:bg-white/90 transition-colors"
              >
                Let&apos;s talk about a product
              </a>
            </section>
          </>
        )}

        {isAi && (
          <>
            {aiGroups.map((group) => (
              <section key={group.label} className="mt-12">
                <h2 className="text-xs uppercase tracking-widest text-white/60 mb-4">{group.label}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {group.slugs.map((slug) => {
                    const p = aiProjectsList.find((project) => project.slug === slug)
                    if (!p) return null
                    return (
                      <Link
                        key={p.slug}
                        to={`/projects/ai/${p.slug}`}
                        className="group flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#0a0a0a] transition-all hover:border-white/30 hover:bg-neutral-950"
                      >
                        <div className="aspect-video overflow-hidden bg-[#090f20]">
                          <img
                            src={p.architectureCard}
                            alt={`${p.title} AI system architecture diagram`}
                            className="h-full w-full object-contain"
                            loading="lazy"
                          />
                        </div>
                        <div className="flex flex-1 flex-col p-5">
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="text-lg font-semibold text-white group-hover:text-red-400 transition-colors">
                              {p.title}
                            </h3>
                            <span className="text-[10px] uppercase tracking-widest text-white/50 border border-white/10 rounded px-2 py-0.5">
                              {p.status}
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-white/70">{p.role}</p>
                          <p className="mt-2 text-sm text-white/70">{p.summary}</p>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </section>
            ))}

            <section className="mt-12">
              <h2 className="text-xs uppercase tracking-widest text-white/60 mb-4">Capabilities</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 max-w-3xl">
                {aiCapabilities.map((capability) => (
                  <li key={capability} className="text-sm text-white/70">{capability}</li>
                ))}
              </ul>
            </section>

            <section className="mt-12">
              <h2 className="text-xs uppercase tracking-widest text-white/60 mb-4">How to choose</h2>
              <ul className="grid grid-cols-1 gap-y-3 max-w-3xl">
                {aiChoosingAid.map((entry) => (
                  <li key={entry.question} className="text-sm text-white/70">
                    <span className="text-white/90">{entry.question}:</span> {entry.systems}
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}

        {designHub && (
          <>
            <section className="mt-12">
              <h2 className="text-xs uppercase tracking-widest text-white/60 mb-4">Featured work</h2>
              {designLead && (
                <p className="text-base text-white/80 max-w-3xl mb-6">{designLead.lede}</p>
              )}
              {designHub.groups.map((group) => (
                <div key={group.label} className="mb-10">
                  {designHub.groups.length > 1 && (
                    <h3 className="text-sm uppercase tracking-widest text-white/60 mb-4">{group.label}</h3>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {group.slugs.map((slug) => {
                      const p = designProjects.find((project) => project.slug === slug)
                      if (!p) return null
                      return (
                        <Link
                          key={p.slug}
                          to={`/projects/${category}/${p.slug}`}
                          className="group flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#0a0a0a] transition-all hover:border-white/30 hover:bg-neutral-950"
                        >
                          <div className="aspect-video overflow-hidden bg-neutral-900">
                            <img
                              src={p.cardImage}
                              alt={`${p.title} ${disciplineOf(p.category)} project cover`}
                              className="h-full w-full object-cover object-top"
                              loading="lazy"
                            />
                          </div>
                          <div className="flex flex-1 flex-col p-5">
                            <h3 className="text-lg font-semibold text-white group-hover:text-red-400 transition-colors">
                              {p.title}
                            </h3>
                            <p className="mt-1 text-xs text-white/50">{p.client ?? cat.shortTitle}</p>
                            <p className="mt-2 text-sm text-white/70">{p.description}</p>
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              ))}
            </section>

            <section className="mt-12">
              <h2 className="text-xs uppercase tracking-widest text-white/60 mb-4">Capabilities</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 max-w-3xl">
                {designHub.capabilities.map((capability) => (
                  <li key={capability} className="text-sm text-white/70">{capability}</li>
                ))}
              </ul>
            </section>

            <section className="mt-12">
              <h2 className="text-xs uppercase tracking-widest text-white/60 mb-4">Process</h2>
              <p className="text-sm text-white/70 max-w-3xl">{designHub.process}</p>
            </section>

            <section className="mt-12">
              <h2 className="text-xs uppercase tracking-widest text-white/60 mb-4">Start a project</h2>
              <p className="text-sm text-white/70 max-w-3xl mb-6">{designHub.cta}</p>
              <a
                href="mailto:raqeebsyed0@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm tracking-wide uppercase bg-white text-black hover:bg-white/90 transition-colors"
              >
                Let&apos;s talk about design work
              </a>
            </section>
          </>
        )}
      </div>
    </PageLayout>
  )
}