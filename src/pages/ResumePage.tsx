import PageLayout from '../components/PageLayout'
import { Mail, Phone, MapPin } from 'lucide-react'

const summary =
  'I build working AI systems: agent fleets with defined roles, reusable skill libraries, lead pipelines whose state lives in the product tables, operations consoles and human approval layers. I am a commercial operator as well as a builder: design and sales background, so I define the problem in business terms before choosing a tool.'

// Contact number exactly as displayed. The href below is derived from PHONE so
// the dialable value is never authored separately and can never pick up masked
// characters.
const PHONE = '+966 58 118 6819'

const sections = [
  {
    title: 'AI SYSTEMS BUILT',
    items: [
      'Agent Fleet: nine agent seats and an orchestration lane under one governed board',
      'Skills Library: versioned, reusable agent procedures',
      'LeadJin: KSA lead discovery, verification and pipeline tracking in its own tables',
      'Operations & Marketing plugin: rig, well and job-cycle console with reconciliation',
      'Approval Inbox: human review in front of irreversible agent actions',
      'Paperclip Plugin: connects the agent runtime to the work board (Running)',
      'Hermes Runtime Integration: runtime configuration with recorded runs (Running)',
      'Automations: scheduled workflows and pipelines (Paused, nothing scheduled today)',
    ],
  },
  {
    title: 'CORE STRENGTHS',
    items: [
      'Requirements and workflow definition',
      'Building with AI coding agents against real repositories',
      'Integration and troubleshooting',
      'Testing and validation of AI output',
      'Presentation and information design',
    ],
  },
  {
    title: 'DESIGN BACKGROUND',
    items: [
      'Brand identity systems',
      'Executive and technical presentations',
      'Campaign and social creative',
      'Website and digital design',
    ],
  },
  {
    title: 'SELECTED CLIENTS',
    items: [
      'Euphoria Experiences',
      'Buyology',
      'GRC',
      'Jalal',
      'Marsa Atelier',
      'Najd Sands',
      'Flowserve',
      'Blaize',
      'White Graphics',
    ],
  },
]

// Experience lines held as page catalogue data from the audited brief.
const experience = [
  'Senior Graphic Designer, Euphoria Experiences, Jan 2026 to Present, Dammam, KSA',
  'Visual Communications & Pre-Sales Specialist, White Graphics Advertising Co., Nov 2024 to Jan 2026, Dammam, KSA',
  'Senior Creative & Marketing Specialist, Tawasol Advertising Agency / Mounts & Seas Entertainments, Jan 2023 to Oct 2023, KSA & India',
  'Marketing Communications Specialist, Learn Bay / Eloappz / D Third Eye Studio, Aug 2020 to Dec 2022, India',
]

export default function ResumePage() {
  return (
    <PageLayout>
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <p className="text-xs text-white/50 uppercase tracking-widest mb-4">
            Resume
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl tracking-wide uppercase font-normal leading-[0.9]">
            RAQEEB HUSSAIN
          </h1>
          <p className="text-sm text-white/60 mt-3">AI product builder &amp; commercial operator</p>
        </div>

        <div className="flex flex-wrap gap-6 text-xs text-white/50 mb-12 pb-8 border-b border-white/10">
          <a href="mailto:raqeebsyed0@gmail.com" className="flex items-center gap-1.5 py-1.5 underline underline-offset-4 decoration-white/30">
            <Mail size={12} />
            <span className="underline underline-offset-4 decoration-white/30">raqeebsyed0@gmail.com</span>
          </a>
          <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="flex items-center gap-1.5 py-1.5 underline underline-offset-4 decoration-white/30">
            <Phone size={12} />
            <span className="underline underline-offset-4 decoration-white/30">+966 58 118 6819</span>
          </a>
          <span className="flex items-center gap-1.5">
            <MapPin size={12} />
            Dammam, Saudi Arabia
          </span>
        </div>

        <section className="mb-12">
          <h2 className="text-xs text-white/50 uppercase tracking-widest mb-3">
            Profile
          </h2>
          <p className="text-sm text-white/80 leading-relaxed max-w-2xl">{summary}</p>
        </section>

        {sections.map((section) => (
          <section key={section.title} className="mb-10">
            <h2 className="text-xs text-white/50 uppercase tracking-widest mb-4">
              {section.title}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
              {section.items.map((item) => (
                <li key={item} className="text-sm text-white/80 flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-white/30 mt-2 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="mb-10">
          <h2 className="text-xs text-white/50 uppercase tracking-widest mb-4">
            EXPERIENCE
          </h2>
          <div className="space-y-3">
            {experience.map((line) => (
              <p key={line} className="text-sm text-white/80 leading-relaxed border-l border-white/10 pl-4">
                {line}
              </p>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xs text-white/50 uppercase tracking-widest mb-4">
            EDUCATION &amp; LANGUAGES
          </h2>
          <p className="text-sm text-white/80 leading-relaxed">
            BA Journalism &amp; Mass Communication, IMS Unison University (2017-2020), fluent English, conversational Arabic and Urdu.
          </p>
        </section>

      </div>
    </PageLayout>
  )
}
