/**
 * Blog authors, keyed by the author slug used in the post front matter (the Webflow CMS slug).
 * Names are as shown on the live author pages (myfundbox.com/author/<slug>), checked 2026-12-09.
 * A post without an author is attributed to the MYFUNDBOX team.
 */
export const BLOG_AUTHORS: Record<string, { name: string }> = {
  'asra-anjum': { name: 'Asra Anjum' },
  sajitha: { name: 'Sajitha' },
  'asma-zahra': { name: 'Asma Zahara' },
  'yasmeen-thimir': { name: 'Yasmeen Thimiri' },
};

export const BLOG_TEAM_AUTHOR = { en: 'MYFUNDBOX team', de: 'MYFUNDBOX-Team' } as const;
