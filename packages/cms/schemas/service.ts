export default {
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    { name: 'title', type: 'string', validation: (r: any) => r.required() },
    { name: 'slug', type: 'slug', options: { source: 'title' } },
    { name: 'summary', type: 'text' },
    { name: 'benefits', type: 'array', of: [{ type: 'string' }] },
    { name: 'ctaLabel', type: 'string' }
  ]
};
