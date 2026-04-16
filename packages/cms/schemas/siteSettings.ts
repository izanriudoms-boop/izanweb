export default {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    { name: 'siteTitle', type: 'string' },
    { name: 'siteDescription', type: 'text' },
    { name: 'primaryCtaUrl', type: 'url' }
  ]
};
