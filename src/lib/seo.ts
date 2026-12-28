import { aiProjects, categories, projects, products } from '../data/portfolio'

// Public origin of this SPA; every emitted URL is absolute and crawlable.
export const SITE_ORIGIN = 'https://raqeeb-website-mu.vercel.app'

// Real files under public/ — safe to use as share-card images.
const DEFAULT_IMAGE_PATH = 'assets/brand/euphoria/cover.png'
const CATEGORY_IMAGES: Record<string, string> = {
  'brand-identity': 'assets/brand/euphoria/cover.png',
  'presentation-design': 'assets/presentation/blaize/blaize-01.jpg',
  'social-media': 'assets/social/arata/arata-1.png',
  websites: 'assets/websites/marsa-atelier@1400w.jpg',
  ai: 'assets/ai/diagrams/fleet/fleet-topology.png',
  products: 'assets/products/ayar-live-desktop.webp',
}

export interface RouteMeta {
  title: string
  description: string
  image: string
  url: string
}

// Audited page copy: .audit-2026-11-28/report/content_main.json -> pages.* (seo_title / meta).
const categoryCount = (id: string) => projects.filter((p) => p.category === id).length

const PAGES: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Raqeeb Hussain: Graphic Designer & AI Product Builder',
    description:
      'Graphic designer and AI product builder in Dammam, Saudi Arabia. Brand identity, visual communication, marketing collateral and campaign design alongside AI implementation, agent systems, automation and products.',
  },
  '/about': {
    title: 'About Raqeeb Hussain: Graphic Designer & AI Product Builder',
    description:
      'Graphic design, brand identity and visual communication with client-facing marketing and sales, then AI implementation and product building: how Raqeeb Hussain defines requirements, directs AI coding agents and ships systems that hold up in use.',
  },
  '/process': {
    title: 'How I Work: AI Implementation Process | Raqeeb Hussain',
    description:
      'Seven steps from problem to running system: diagnose, define, design, build with AI agents, integrate, verify, operate.',
  },
  '/projects': {
    title: 'Graphic Design, Brand Identity, AI Systems & Products | Raqeeb Hussain',
    description:
      `${projects.length} design projects (${categoryCount('brand-identity')} brand identity, ${categoryCount('presentation')} presentation, ${categoryCount('social-media')} social media, ${categoryCount('websites')} websites), ${aiProjects.length} AI systems and ${products.length} products: graphic design, brand identity, marketing, campaign creative, agent fleets, automation and tools.`,
  },
  '/resume': {
    title: 'Resume: Raqeeb Hussain, Graphic Designer & AI Product Builder',
    description:
      'Resume of Raqeeb Hussain: graphic design, brand identity, visual communication and marketing, next to AI implementation, agent systems and automation. Dammam, Saudi Arabia.',
  },
}

const absoluteImage = (path: string | undefined): string =>
  `${SITE_ORIGIN}/${(path || DEFAULT_IMAGE_PATH).replace(/^\/+/, '')}`

const build = (
  title: string,
  description: string,
  imagePath: string | undefined,
  pathname: string,
): RouteMeta => ({
  title,
  description,
  image: absoluteImage(imagePath),
  url: `${SITE_ORIGIN}${pathname}`,
})

const SITE_DEFAULT: RouteMeta = build(
  PAGES['/'].title,
  PAGES['/'].description,
  DEFAULT_IMAGE_PATH,
  '/',
)

/**
 * Resolve one router pathname (no hash) to its unique metadata.
 * Unknown paths resolve to the site default and never borrow a named route's title.
 */
export function resolveRouteMeta(pathname: string): RouteMeta {
  const clean = (pathname || '/').split(/[?#]/)[0].replace(/\/+$/, '') || '/'
  const segments = clean.split('/').filter(Boolean)

  const page = PAGES[clean]
  if (page) return build(page.title, page.description, DEFAULT_IMAGE_PATH, clean)

  if (segments[0] === 'projects') {
    // /projects/<category>
    if (segments.length === 2) {
      const category = categories.find((c) => c.slug === segments[1])
      if (category) {
        return build(
          category.seoTitle,
          category.seoDescription,
          CATEGORY_IMAGES[category.slug] || DEFAULT_IMAGE_PATH,
          clean,
        )
      }
    }

    // /projects/ai/<slug> and /projects/<category>/<slug>
    if (segments.length === 3) {
      if (segments[1] === 'ai') {
        const ai = aiProjects.find((p) => p.slug === segments[2])
        if (ai) return build(ai.seoTitle, ai.seoDescription, ai.architecture, clean)
      } else if (segments[1] === 'products') {
        const product = products.find((p) => p.slug === segments[2])
        if (product) return build(product.seoTitle, product.seoDescription, product.architecture, clean)
      } else {
        const category = segments[1]
        const design =
          projects.find(
            (p) =>
              p.slug === segments[2] &&
              (p.category === category || p.category === category.replace(/-design$/, '')),
          ) || projects.find((p) => p.slug === segments[2])
        if (design) {
          return build(design.seoTitle, design.seoDescription, design.thumbnail, clean)
        }
      }
    }
  }

  return SITE_DEFAULT
}
