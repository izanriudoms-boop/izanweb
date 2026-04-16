export const siteConfig = {
  name: 'Izan',
  description: 'Automatización de procesos para pymes: menos tareas manuales, más crecimiento.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
};

export function absoluteUrl(path = '/') {
  return `${siteConfig.url}${path}`;
}
