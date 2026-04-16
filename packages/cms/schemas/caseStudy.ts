export default {
  name: 'caseStudy',
  title: 'Case Study',
  type: 'document',
  fields: [
    { name: 'title', type: 'string', validation: (r: any) => r.required() },
    { name: 'problem', type: 'text' },
    { name: 'solution', type: 'text' },
    { name: 'result', type: 'text' },
    { name: 'kpi', type: 'string' },
    { name: 'featured', type: 'boolean', initialValue: false }
  ]
};
