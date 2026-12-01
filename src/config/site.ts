/**
 * Centralized site configuration
 * This ensures consistent branding across all pages and components
 */
export const SITE_CONFIG = {
  /**
   * Full company name used for all site metadata, SEO, and branding
   */
  fullName: 'Texas Best Sprinklers, Drainage and Lighting',
  
  /**
   * Legal entity name for business documents and structured data
   */
  legalName: 'Texas Best Sprinklers, Drainage and Lighting LLC',
  
  /**
   * Short name for space-constrained areas
   */
  shortName: 'Texas Best Sprinklers and Drainage',

  /**
   * State license number (LI) for irrigation contractor
   */
  licenseNumber: 'LI22462',

  /**
   * Published hours from the Google Business Profile for
   * Texas Best Sprinklers, Drainage and Lighting LLC
   * (10011 Harmon Rd Ste 133, Fort Worth, TX 76177).
   * Verified from the live Google Maps listing on 2026-11-30 (America/Los_Angeles).
   */
  hours: {
    monSatOpens: '07:00',
    monSatCloses: '19:00',
    sundayOpens: '09:00',
    sundayCloses: '17:00',
    footer: 'Hours: 7AM-7PM Mon-Sat, 9AM-5PM Sunday',
    faq: 'We’re available 7AM–7PM, Monday through Saturday, and 9AM–5PM on Sundays.',
  },
} as const;

/**
 * Default site name to use throughout the application
 * Uses fullName for consistency
 */
export const DEFAULT_SITE_NAME = SITE_CONFIG.fullName;
