import { aiProjects } from '../data/ai-projects'
import { projects, categories, products } from '../data/portfolio'
import PageLayout from '../components/PageLayout'
import { Link } from 'react-router-dom'

const categoryGridColumns: Record<string, string> = {
  'brand-identity': 'grid-cols-1 sm:grid-cols-2',
  'presentation-design': 'grid-cols-1 sm:grid-cols-2 md:grid-cols-4',
  'social-media': 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3',
  'websites': 'grid-cols-1 sm:grid-cols-2 md:grid-cols-4',
}

const designSectionCopy: Record<
  string,
  { count: string; sentence: string; capabilities: string }
> = {
  'brand-identity': {
    count: `${projects.filter((p) => p.category === 'brand-identity').length} projects`,
    sentence:
      'Brand identity is a system, not a logo file: a mark, a palette, a type scale, and the written rules that keep them consistent once a team starts using them.',
    capabilities:
      'Capabilities: logo and wordmark construction, colour palette, type pairing and type scale, layout system, application examples, and a full identity document as the deliverable.',
  },
  'presentation-design': {
    count: `${projects.filter((p) => p.category === 'presentation').length} projects`,
    sentence:
      'A presentation carries a decision. The job is to make the argument visible in the order the audience needs it, in slides that survive being read aloud, projected, or left behind as a document.',
    capabilities:
      'Capabilities: technical proposal layout systems, event presentation design for projection, brand proposal design, corporate brochure layout, and reading order across long documents.',
  },
  'social-media': {
    count: `${projects.filter((p) => p.category === 'social-media').length} projects`,
    sentence:
      'Campaign creative is a constraint problem: one message, one product, one grid, and a brand that must stay recognisable after the fourth asset. Campaigns are kept as sets rather than singles.',
    capabilities:
      'Capabilities: campaign set design, one message carried across formats, grid discipline for feed, story and square, and brand consistency across a set.',
  },
  'websites': {
    count: `${projects.filter((p) => p.category === 'websites').length} projects`,
    sentence:
      'Website work here is design and layout direction: structure, hierarchy and the visual system a build team can implement. Where a live site exists, it is linked.',
    capabilities:
      'Capabilities: positioning and page structure, information hierarchy, visual system and layout direction, and desktop scale captures for build handover.',
  },
}

const designCategories = categories.filter((c) => c.id !== 'ai' && c.id !== 'products')

export default function ProjectsPage() {
  return (
    <PageLayout>
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="text-xs text-white/50 uppercase tracking-widest mb-4">Portfolio</p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl tracking-wide uppercase font-normal leading-[0.9]">
            WORK
          </h1>
          <p className="mt-4 max-w-3xl text-xs uppercase tracking-widest text-white/50">
            Graphic Design, Visual Communication, Brand Identity, AI Implementation
          </p>
          <p className="mt-3 max-w-3xl text-lg text-white/80">
            {aiProjects.length} AI systems and {projects.length} design projects. The AI work is the
            current practice. The design work is the foundation it stands on.
          </p>
        </div>

        <section className="mb-24">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl tracking-wide uppercase font-normal">AI and Automations</h2>
            <Link
              to="/projects/ai"
              className="inline-flex min-h-11 items-center text-xs text-white/50 hover:text-white transition-colors uppercase tracking-widest whitespace-nowrap py-2"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {aiProjects.map((p) => (
              <div
                key={p.slug}
                className="group flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#0a0a0a] transition-all hover:border-white/30 hover:bg-neutral-950"
              >
                <Link to={`/projects/ai/${p.slug}`} className="flex flex-col flex-1">
                  <div className="aspect-video overflow-hidden bg-[#090f20]">
                    <img
                      src={p.architectureCard}
                      alt={`${p.title} architecture diagram`}
                      className="h-full w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5 pb-0">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg font-semibold text-white group-hover:text-red-400 transition-colors">
                        {p.title}
                      </h3>
                      <span className="text-[10px] uppercase tracking-widest text-white/50 border border-white/10 rounded px-2 py-0.5">
                        {p.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-white/70">{p.role}</p>
                    <p className="mt-2 text-sm text-white/70 line-clamp-2">
                      {p.summary}
                    </p>
                  </div>
                </Link>
                <div className="px-5 pb-5 pt-3 flex flex-wrap items-center gap-2">
                  {p.links?.map((link) =>
                    link.type === 'repo' ? (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex items-center gap-1.5 py-1.5 text-xs text-white/70"
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                        </svg>
                        {link.label}
                      </a>
                    ) : (
                      <a
                        key={link.label}
                        href={link.url}
                        className="inline-flex items-center gap-1.5 py-1.5 text-xs text-white/70"
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polygon points="5 3 19 12 5 21 5 3" />
                        </svg>
                        {link.label}
                      </a>
                    )
                  )}
                  {p.demos?.filter((d) => d.url).map((demo) => (
                    <a
                      key={demo.label}
                      href={demo.url}
                      className="inline-flex items-center gap-1.5 py-1.5 text-xs text-white/70"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                      {demo.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* In-house products: distinct from the eight-system AI catalogue */}
        <section className="mb-24">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl tracking-wide uppercase font-normal">
              In-House Products
            </h2>
            <Link
              to="/projects/products"
              className="inline-flex min-h-11 items-center text-xs text-white/50 hover:text-white transition-colors uppercase tracking-widest whitespace-nowrap py-2"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.map((p) => (
              <Link
                key={p.slug}
                to={`/projects/products/${p.slug}`}
                className="group flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#0a0a0a] transition-all hover:border-white/30 hover:bg-neutral-950"
              >
                <div className="aspect-video overflow-hidden bg-[#090f20]">
                  <img
                    src={p.architectureCard}
                    alt={`${p.title} product interface`}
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
                  <p className="mt-2 text-sm text-white/70 line-clamp-2">
                    {p.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Design projects: grouped by the four design categories */}
        {designCategories.map((category) => {
          const categoryProjects = projects.filter(
            (p) => p.category === category.id
          )
          const sectionCopy = designSectionCopy[category.slug]
          return (
            <section key={category.id} className="mb-24">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl tracking-wide uppercase font-normal">
                  {category.title}
                </h2>
                <Link
                  to={`/projects/${category.slug}`}
                  className="inline-flex min-h-11 items-center text-xs text-white/50 hover:text-white transition-colors uppercase tracking-widest whitespace-nowrap py-2"
                >
                  View All →
                </Link>
              </div>
              {sectionCopy ? (
                <div className="mb-6 max-w-3xl">
                  <p className="text-xs uppercase tracking-widest text-white/50">
                    {sectionCopy.count}
                  </p>
                  <p className="mt-2 text-base text-white/80">
                    {sectionCopy.sentence}
                  </p>
                  <p className="mt-2 text-sm text-white/60">
                    {sectionCopy.capabilities}
                  </p>
                </div>
              ) : null}
              <div
                className={`grid ${categoryGridColumns[category.slug]} gap-4`}
              >
                {categoryProjects.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/projects/${category.slug}/${p.slug}`}
                    className="group flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#0a0a0a] transition-all hover:border-white/30 hover:bg-neutral-950"
                  >
                    <div
                      className={
                        p.slug === 'euphoria-experiences-brand'
                          ? 'overflow-hidden bg-neutral-900 relative'
                          : 'aspect-video overflow-hidden bg-neutral-900 relative'
                      }
                      style={
                        p.slug === 'euphoria-experiences-brand'
                          ? { aspectRatio: '900 / 354' }
                          : undefined
                      }
                    >
                      <img
                        src={p.cardImage}
                        alt={`${p.title} project cover`}
                        className={
                          p.slug === 'euphoria-experiences-brand'
                            ? 'h-full w-full object-contain'
                            : 'h-full w-full object-cover object-top'
                        }
                        loading="lazy"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-lg font-semibold text-white group-hover:text-red-400 transition-colors">
                        {p.title}
                      </h3>
                      <p className="mt-1 text-xs text-white/50">
                        {p.client ?? category.shortTitle}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </PageLayout>
  )
}
