import { aiProjects } from '../data/ai-projects'
import { categories, products, projects } from '../data/portfolio'
import { Navbar } from '../components/Layout'
import { SkipLink } from '../components/SkipLink'

// Third-party host asset (CloudFront CDN): kept exactly as-is, do not replace with an image
const featuredAiOrder = ['agent-fleet', 'leadjin-portal']
const featuredDesignOrder = ['blaize', 'grc']

export default function HomePage() {
  const featuredAi = featuredAiOrder
    .map((slug) => aiProjects.find((p) => p.slug === slug))
    .filter((p): p is typeof aiProjects[number] => Boolean(p))

  const featuredDesign = featuredDesignOrder
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is typeof projects[number] => Boolean(p))

  const categorySlug = (categoryId: string) =>
    categories.find((c) => c.id === categoryId)?.slug ?? categoryId

  const brandCount = projects.filter((p) => p.category === 'brand-identity').length
  const presentationCount = projects.filter((p) => p.category === 'presentation').length
  const socialCount = projects.filter((p) => p.category === 'social-media').length
  const websiteCount = projects.filter((p) => p.category === 'websites').length

  const aiCapabilities = [
    'Agent fleet and role design',
    'Reusable skill libraries',
    'Human approval layers',
    'Runtime configuration and model routing',
    'Scheduled automation (Paused)',
  ]

  const designCapabilities = [
    'Brand identity documents',
    'Presentation and proposal design',
    'Campaign sets',
    'Website layout direction',
  ]

  const routingLinks = [
    { label: 'AI and Automations', count: aiProjects.length, unit: 'systems', href: '#/projects/ai' },
    { label: 'In-House Products', count: products.length, unit: 'products', href: '#/projects/products' },
    { label: 'Brand Identity', count: brandCount, unit: 'projects', href: '#/projects/brand-identity' },
    { label: 'Presentation Design', count: presentationCount, unit: 'projects', href: '#/projects/presentation-design' },
    { label: 'Social Media', count: socialCount, unit: 'projects', href: '#/projects/social-media' },
    { label: 'Websites', count: websiteCount, unit: 'projects', href: '#/projects/websites' },
  ]

  return (
    <div className="relative min-h-screen w-full bg-black text-white">
      <SkipLink />
      {/* Hero: the video is bounded to this section, and everything below it
          stays in normal document flow after the section closes */}
      <section className="relative overflow-hidden">
        {/* Background Video: third-party host asset (CloudFront CDN), kept exactly as-is */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover lg:scale-[1.2]"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260725_114042_d2ed2a89-f2fa-449b-9609-da456344257b.mp4"
            type="video/mp4"
          />
        </video>

        {/* Legibility scrim over the third-party hero video, so the copy holds contrast on bright frames */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/80 to-black/55"
        />
        {/* Mobile only uniform overlay: holds contrast on bright frames at small width */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/40 sm:hidden"
        />

        <div className="relative z-10 flex min-h-[92svh] flex-col px-5 sm:px-6 md:px-10 lg:px-14">
          <Navbar />
          <div className="flex flex-1 flex-col justify-center pb-4">
            {/* Eyebrow */}
            <p className="text-xs uppercase tracking-[0.3em] text-white/60">
              <span className="whitespace-nowrap">AI SYSTEMS</span> ·{' '}
              <span className="whitespace-nowrap">DESIGN SYSTEMS</span>
            </p>

            {/* Hero Headline: stacked phrase lines so the break stays clean at tablet width */}
            <h1 aria-label="AI systems and design systems, built from the same discipline" className="mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] tracking-wide uppercase font-normal leading-[0.95] [text-wrap:balance]">
              <span className="block">AI systems and</span>
              <span className="block">design systems,</span>
              <span className="block">built from the</span>
              <span className="block">same discipline</span>
            </h1>

            <div className="mt-3 -mb-3 -mx-3 max-w-[calc(48rem+1.5rem)] rounded-lg bg-black/35 px-3 py-3 backdrop-blur-sm">
              <p className="text-lg text-white/80 max-w-3xl">
                {aiProjects.length} AI systems and {projects.length} design
                projects: agent fleets, reusable skills and approval layers
                alongside brand identities, presentations, campaign sets and
                website direction.
              </p>

              <p className="mt-6 text-sm leading-relaxed text-white/70 max-w-3xl">
                I came to AI through design and sales, not through a research lab.
                Visual communication taught me to structure information so a
                decision becomes obvious. Client work taught me what a business needs
                before it needs a tool. I turn that into products and systems:
                requirements and workflows defined before code, agents built against
                real repositories, and the result checked before it ships. Automation
                belongs in the same picture only where the trigger, input and output
                are known.
              </p>
            </div>

            {/* Dual CTAs, one for each half of the practice */}
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#/projects/ai"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm tracking-wide uppercase bg-white text-black hover:bg-white/90 transition-colors"
              >
                See the AI work
              </a>
              <a
                href="#/projects"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm tracking-wide uppercase border border-white/20 hover:border-white/40 transition-colors"
              >
                See the design work
              </a>
            </div>
          </div>

          {/* Scroll affordance at the bottom of the hero */}
          <p className="flex items-center gap-3 pb-10 pt-8 text-xs uppercase tracking-[0.3em] text-white/60">
            <span aria-hidden="true">↓</span> Scroll to see the work
          </p>
        </div>
      </section>

      <main id="main" tabIndex={-1} className="px-5 sm:px-6 md:px-10 lg:px-14 pb-16">
        {/* Featured Work: AI systems with statuses, then design pieces */}
        <div className="mt-16">
          <h2 className="text-xs uppercase tracking-[0.3em] text-white/50 mb-8">
            Featured
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredAi.map((p) => (
              <a
                key={p.slug}
                href={`#/projects/ai/${p.slug}`}
                className="group flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#0a0a0a] transition-all hover:border-white/30 hover:bg-neutral-950"
              >
                <div className="aspect-video overflow-hidden bg-[#090f20]">
                  <img
                    src={p.architectureCard}
                    alt={`${p.title} architecture diagram`}
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold text-white group-hover:text-red-400 transition-colors">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-widest text-white/50">
                    {p.status}
                  </p>
                  <p className="mt-2 text-sm text-white/70">
                    {p.summary}
                  </p>
                </div>
              </a>
            ))}
            {featuredDesign.map((p) => (
              <a
                key={p.slug}
                href={`#/projects/${categorySlug(p.category)}/${p.slug}`}
                className="group flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#0a0a0a] transition-all hover:border-white/30 hover:bg-neutral-950"
              >
                <div className="aspect-video overflow-hidden bg-neutral-900">
                  <img
                    src={p.cardImage}
                    alt={`${p.title} design work`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs uppercase tracking-widest text-white/50">
                    {p.slideSubtitle}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-white group-hover:text-red-400 transition-colors">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/70">
                    {p.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Capabilities: two groups, one for each half of the practice */}
        <div className="mt-16">
          <h2 className="text-xs uppercase tracking-[0.3em] text-white/50 mb-8">
            Capabilities
          </h2>

          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="text-sm uppercase tracking-[0.25em] text-white">
                AI capabilities
              </h3>
              <p className="text-xs uppercase tracking-widest text-white/50">
                {aiProjects.length} AI systems
              </p>
            </div>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {aiCapabilities.map((cap) => (
                <div
                  key={cap}
                  className="rounded-lg border border-white/10 p-4 bg-[#0a0a0a]/50"
                >
                  <p className="text-sm text-white/80">{cap}</p>
                </div>
              ))}
            </div>
            <a
              href="#/projects/ai"
              className="mt-4 inline-block text-sm text-white/70 underline underline-offset-4 hover:text-white transition-colors"
            >
              See AI and Automations
            </a>
          </div>

          <div className="mt-12">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="text-sm uppercase tracking-[0.25em] text-white">
                Design systems
              </h3>
              <p className="text-xs uppercase tracking-widest text-white/50">
                {projects.length} design projects: {brandCount} brand identity,{' '}
                {presentationCount} presentation, {socialCount} social media,{' '}
                {websiteCount} websites
              </p>
            </div>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {designCapabilities.map((cap) => (
                <div
                  key={cap}
                  className="rounded-lg border border-white/10 p-4 bg-[#0a0a0a]/50"
                >
                  <p className="text-sm text-white/80">{cap}</p>
                </div>
              ))}
            </div>
            <a
              href="#/projects"
              className="mt-4 inline-block text-sm text-white/70 underline underline-offset-4 hover:text-white transition-colors"
            >
              See all design work
            </a>
          </div>
        </div>

        {/* Design background: routing block for both halves of the practice */}
        <div className="mt-16">
          <h2 className="text-xs uppercase tracking-[0.3em] text-white/50 mb-8">
            Design background
          </h2>
          <p className="text-sm text-white/70 max-w-3xl">
            {projects.length} design projects: {brandCount} brand identity,{' '}
            {presentationCount} presentation design, {socialCount} social media
            and {websiteCount} websites. The foundation the AI work is built on.
          </p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {routingLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg border border-white/10 p-4 bg-[#0a0a0a]/50 hover:border-white/30 transition-colors"
              >
                <p className="text-sm text-white/80">
                  {link.label} ({link.count} {link.unit})
                </p>
              </a>
            ))}
          </div>
        </div>

        {/* Closing CTA: one line and button for each intent */}
        <div className="mt-16 border-t border-white/10 pt-8">
          <p className="text-sm text-white/60 mb-4">
            If a workflow eats hours of your week, tell me what it is and who
            does it now.
          </p>
          <p className="text-sm text-white/60 mb-6">
            If a decision needs a document, a deck or an identity, tell me who
            reads it and what it has to prove.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="mailto:raqeebsyed0@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm tracking-wide uppercase bg-white text-black hover:bg-white/90 transition-colors"
            >
              Let's talk about AI work
            </a>
            <a
              href="mailto:raqeebsyed0@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm tracking-wide uppercase border border-white/20 hover:border-white/40 transition-colors"
            >
              Let's talk about design work
            </a>
          </div>
        </div>
      </main>
    </div>
  )
}
