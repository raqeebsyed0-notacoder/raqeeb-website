// Shared data interfaces for the Raqeeb portfolio correction (audited copy).
// Contract per .audit-2026-11-28/correction/briefs/data.md — exact field names
// the renderers are written against.

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: 'brand-identity' | 'presentation' | 'social-media' | 'websites';
  sourceFolder: string;
  year: number | null;
  client: string | null;
  description: string | null;
  thumbnail: string;
  cardImage: string;
  slideImage: string;
  slideSubtitle: string;
  slideAspectRatio: string;
  slideObjectFit: 'cover' | 'contain';
  media: string[];
  mediaTypes: string[];
  originalFiles: string[];
  brandColors?: string[];
  brandFonts?: string[];
  pdfRatio?: string;
  liveUrl?: string;
  liveFront?: string;
  liveUrls?: { label: string; url: string }[];
  // audited copy
  eyebrow: string;
  lede: string;
  facts: string;
  look: string;
  seoTitle: string;
  seoDescription: string;
}

export interface Category {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  sourceFolder: string;
  lede: string;
  note: string;
  seoTitle: string;
  seoDescription: string;
}

export interface AiProject {
  id: string;
  title: string;
  slug: string;
  eyebrow: string;
  lede: string;
  summary: string;
  how: string[];
  contribution: string;
  verified: string;
  limits: string;
  status: 'Running' | 'Pilot' | 'Paused' | 'Archived' | 'Prototype' | 'Live';
  role: string;
  stack: string[];
  architecture: string;
  architectureWidth: number;
  architectureHeight: number;
  architectureCard: string;
  /** Optional caption for the architecture figure. Defaults to the existing label. */
  architectureCaption?: string;
  screenshots: string[];
  // For diagram links, width and height are the embed frame size: the SVG
  // viewBox units of the diagram HTML, not the exported PNG pixel size.
  // The PNG size lives in architectureWidth and architectureHeight above.
  // HTMLEmbedViewer compensates for the embed stylesheet padding when it
  // sizes the frame, so these stay plain viewBox units.
  links: { label: string; url: string; type: 'diagram' | 'portal' | 'external' | 'repo'; width?: number; height?: number }[];
  demos: { label: string; url: string }[];
  seoTitle: string;
  seoDescription: string;
}
