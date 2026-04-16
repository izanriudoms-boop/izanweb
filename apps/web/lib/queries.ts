import { groq } from 'next-sanity';

export const siteSettingsQuery = groq`*[_type == "siteSettings"][0]{
  siteTitle,
  siteDescription,
  primaryCtaUrl
}`;

export const servicesQuery = groq`*[_type == "service"]|order(_createdAt desc){
  _id,
  title,
  summary,
  benefits,
  ctaLabel
}`;

export const caseStudiesQuery = groq`*[_type == "caseStudy"]|order(featured desc, _createdAt desc){
  _id,
  title,
  problem,
  solution,
  result,
  kpi,
  featured
}`;
