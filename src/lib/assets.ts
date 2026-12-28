/**
 * Asset paths in the data files are stored relative to the site root, e.g.
 * "assets/projects/x/a.jpg" (the file lives in public/assets/projects/x/a.jpg).
 * Routes are real paths (/projects/social-media/arata), so a relative src
 * resolves under the current route and 404s. Normalise once at the data
 * boundary so every consumer gets a root-relative URL.
 */
export const asset = (path: string): string => (path.startsWith('/') ? path : `/${path}`)