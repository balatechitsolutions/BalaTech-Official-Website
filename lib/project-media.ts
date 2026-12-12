type MediaImage = { image_url: string; alt_text: string };

const projectImages=[
 {src:'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85',alt:'Retail e-commerce and checkout experience'},
 {src:'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=85',alt:'Modern hospital reception and healthcare setting'},
 {src:'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85',alt:'Business software analytics dashboard'}
];

const legacyPlacements = new Map([
  ['bala-fashion-rayachoty', { slot: 'project-marketplace', fallback: 0 }],
  ['hospital-website-experience', { slot: 'project-hospital', fallback: 1 }],
  ['business-management-tools', { slot: 'project-business', fallback: 2 }],
]);

export function projectMediaSlot(id: string) {
  return `project-${id}`;
}

export function getProjectImage(
  project: { id: string; slug: string; title: string },
  media: Record<string, MediaImage>,
) {
  const legacy = legacyPlacements.get(project.slug);
  const image = media[projectMediaSlot(project.id)] ?? media[`project-${project.slug}`]
    ?? (legacy ? media[legacy.slot] : undefined);

  if (image) return { src: image.image_url, alt: image.alt_text || project.title };
  return legacy ? projectImages[legacy.fallback] : undefined;
}
