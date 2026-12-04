import { certifications, education } from '@/data/experience';
import { company, site } from '@/data/site';
import { research, work } from '@/data/work';

/**
 * One connected JSON-LD @graph, the same pattern as leelaramtechnologies.com:
 * WebSite → ProfilePage → Person, plus the two products and the paper. The
 * company node reuses the @id the company site declares for itself, so search
 * engines join the two sites into one entity.
 */
export default function StructuredData() {
  const PERSON = `${site.url}/#person`;
  const WEBSITE = `${site.url}/#website`;
  const ORG = company.schemaId;

  const graph = [
    {
      '@type': 'WebSite',
      '@id': WEBSITE,
      url: site.url,
      name: site.name,
      description: site.metaDescription,
      inLanguage: 'en-IN',
      publisher: { '@id': PERSON },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${site.url}/#profile`,
      url: site.url,
      name: `${site.name}: ${site.role}`,
      isPartOf: { '@id': WEBSITE },
      mainEntity: { '@id': PERSON },
      about: { '@id': PERSON },
      // Google wants a full ISO 8601 date-time with a timezone here, not a bare date.
      dateCreated: '2025-09-12T00:00:00+05:30',
      dateModified: '2026-12-03T16:12:00+05:30',
      inLanguage: 'en-IN',
    },
    {
      '@type': 'Person',
      '@id': PERSON,
      name: site.name,
      givenName: 'Sumit',
      familyName: 'Chavda',
      alternateName: 'सुमित चावडा',
      url: site.url,
      email: `mailto:${site.email}`,
      image: `${site.url}/opengraph-image`,
      jobTitle: 'Full-Stack Software Engineer',
      description: site.intro,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Mumbai',
        addressRegion: 'Maharashtra',
        addressCountry: 'IN',
      },
      worksFor: [
        { '@id': ORG },
        { '@type': 'Organization', name: 'Lucira Jewelry', url: 'https://www.lucirajewelry.com/' },
      ],
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: education.school,
        address: { '@type': 'PostalAddress', addressLocality: 'Mumbai', addressCountry: 'IN' },
      },
      hasCredential: certifications.map((c) => ({ '@type': 'EducationalOccupationalCredential', name: c })),
      knowsAbout: [
        'Full-stack development',
        'TypeScript',
        'React',
        'Next.js',
        'React Native',
        'Node.js',
        'Shopify app development',
        'Headless commerce',
        'PostgreSQL',
        'MongoDB',
        'LLM integration',
        'Analytics engineering',
        'Core Web Vitals',
        'Generative adversarial networks',
      ],
      sameAs: [
        site.socials.github,
        site.socials.linkedin,
        site.socials.youtube,
        research.ieeeUrl,
        `${company.url}/about`,
        company.authorPage,
        // The founder node on the company site, so both describe one person.
        `${company.url}/#founder`,
      ],
    },
    {
      '@type': 'Organization',
      '@id': ORG,
      name: company.name,
      url: company.url,
      slogan: company.slogan,
      founder: { '@id': PERSON },
      sameAs: [company.linkedin],
    },
    {
      '@type': 'MobileApplication',
      '@id': `${site.url}/#upfront`,
      name: 'Upfront: AI Resume & Career',
      url: company.app.url,
      installUrl: company.app.playUrl,
      sameAs: [company.app.playUrl],
      operatingSystem: 'Android',
      applicationCategory: 'BusinessApplication',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      author: { '@id': PERSON },
      publisher: { '@id': ORG },
      description: work.find((w) => w.slug === 'upfront')?.summary,
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${site.url}/#sellrank`,
      name: 'SellRank',
      url: company.product.url,
      installUrl: company.product.appStoreUrl,
      sameAs: [company.product.appStoreUrl],
      operatingSystem: 'Web (Shopify admin)',
      applicationCategory: 'BusinessApplication',
      author: { '@id': PERSON },
      publisher: { '@id': ORG },
      description: work.find((w) => w.slug === 'sellrank')?.summary,
    },
    {
      '@type': 'ScholarlyArticle',
      '@id': `${site.url}/#igarss-2025`,
      headline: research.title,
      author: { '@id': PERSON },
      about: 'SAR-to-optical image translation with generative adversarial networks',
      publisher: { '@type': 'Organization', name: 'IEEE' },
      isPartOf: { '@type': 'PublicationEvent', name: 'IEEE IGARSS 2025', location: 'Brisbane, Australia' },
      sameAs: [research.ieeeUrl],
      datePublished: '2025',
      description: research.summary,
    },
    // Client and employer projects with public URLs.
    ...work
      .filter((w) => w.url && !['upfront', 'sellrank'].includes(w.slug))
      .map((w) => ({
        '@type': 'CreativeWork',
        name: w.name,
        url: w.url,
        description: w.summary,
        creator: { '@id': PERSON },
      })),
  ];

  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  return (
    <script
      type="application/ld+json"
      // Content is authored by us, not user input.
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
