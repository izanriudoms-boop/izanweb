import { sanityClient } from './sanity';
import { caseStudiesQuery, servicesQuery, siteSettingsQuery } from './queries';

export async function getSiteSettings() {
  if (!sanityClient) return null;
  try {
    return await sanityClient.fetch(siteSettingsQuery);
  } catch {
    return null;
  }
}

export async function getServices() {
  if (!sanityClient) return [];
  try {
    return await sanityClient.fetch(servicesQuery);
  } catch {
    return [];
  }
}

export async function getCaseStudies() {
  if (!sanityClient) return [];
  try {
    return await sanityClient.fetch(caseStudiesQuery);
  } catch {
    return [];
  }
}
