// Pure static site: every page can be prerendered, so Netlify serves the
// shell from the CDN and only the /api/* and /create form action hit
// functions on demand.
export const prerender = 'auto';
export const trailingSlash = 'never';
