import type { Metadata } from 'next';
import { Fragment, type ReactNode } from 'react';
import { Header, Footer, CTA, JsonLd } from '../../components';
import { ArticleSidebar, type TocItem } from '../../article-sidebar';
import { providerGuide as guide } from '../../top-outsourced-business-support-service-providers';

const base = 'https://outsourcedcompany.com';
const pageUrl = `${base}/blog/${guide.slug}`;

const toc: TocItem[] = [
  { id: 'selection-criteria-and-ownership-disclosure', label: 'Selection criteria and ownership' },
  { id: 'provider-comparison-table', label: 'Provider comparison table' },
  { id: 'ranked-profiles-and-verified-service-scope', label: 'Ranked profiles and service scope' },
  { id: 'choosing-by-workflow-budget-and-handoff-needs', label: 'Choosing by workflow and budget' },
];

export const metadata: Metadata = {
  title: guide.title,
  description: guide.description,
  alternates: { canonical: `/blog/${guide.slug}` },
  openGraph: {
    title: guide.title,
    description: guide.description,
    url: `/blog/${guide.slug}`,
    type: 'article',
    publishedTime: guide.updated,
    modifiedTime: guide.updated,
    images: [guide.image],
  },
  twitter: {
    card: 'summary_large_image',
    title: guide.title,
    description: guide.description,
    images: [guide.image],
  },
};

function Inline({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const href = match[2];
    const external = !href.startsWith(base + '/');
    parts.push(
      <a
        key={`link-${key++}`}
        className="inline-link"
        href={href}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      >
        {match[1]}
      </a>,
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts.map((part, index) => <Fragment key={index}>{part}</Fragment>)}</>;
}

function Paragraphs({ items }: { items: string[] }) {
  return <>{items.map((paragraph, index) => <p key={index}><Inline text={paragraph} /></p>)}</>;
}

function BodyCta({ position, eyebrow, heading, body, label }: { position: 'top' | 'middle' | 'bottom'; eyebrow: string; heading: string; body: string; label: string }) {
  return (
    <aside className="article-rotating-banner provider-cta" data-article-banner data-banner-position={position} aria-label={heading}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{heading}</h2>
        <p>{body}</p>
      </div>
      <a className="article-cta-button" data-banner-cta href="/contact-us">{label}</a>
    </aside>
  );
}

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Article', 'BlogPosting'],
      headline: guide.title,
      description: guide.description,
      image: `${base}${guide.image}`,
      url: pageUrl,
      datePublished: guide.updated,
      dateModified: guide.updated,
      author: { '@type': 'Organization', name: 'Outsourced Company', url: base },
      publisher: { '@type': 'Organization', name: 'Outsourced Company', url: base },
      mainEntityOfPage: pageUrl,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: base },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${base}/blog` },
        { '@type': 'ListItem', position: 3, name: guide.title, item: pageUrl },
      ],
    },
  ],
};

export default function ProviderGuidePage() {
  const referenceRows = guide.tableRows;
  return (
    <>
      <Header />
      <main id="main-content" className="section">
        <JsonLd data={schema} />
        <article className="container guide-article provider-guide" data-article-marker={guide.marker}>
          <header className="provider-guide-hero" data-provider-hero>
            <div className="provider-guide-hero-copy">
              <p className="eyebrow">Outsourced buyer guide · Published <time dateTime={guide.updated}>December 18, 2026</time></p>
              <h1>{guide.title}</h1>
              <p className="lead">{guide.description}</p>
            </div>
            <figure className="provider-guide-hero-figure">
              <img
                className="provider-guide-hero-image"
                src={guide.image}
                alt="Top 50 Outsourced Business Support Service Providers guide cover showing two colleagues reviewing work at a shared desk in a busy office"
                width="1200"
                height="630"
              />
            </figure>
          </header>

          <div className="article-layout">
            <ArticleSidebar
              items={toc}
              family="Blog guide"
              updated="December 18, 2026"
              related={[
                { href: '/services/customer-experience-support', label: 'Customer experience support' },
                { href: '/services', label: 'Compare service scopes' },
                { href: '/blog/how-to-compare-outsourcing-companies', label: 'How to compare outsourcing companies' },
              ]}
            />
            <div className="article-reading" data-article-body>
              <BodyCta
                position="top"
                eyebrow="Start with one task"
                heading="Name the work before you ask for a quote."
                body="Bring the repeat task, the tools it touches, and the person who checks the result. That short brief makes every provider conversation easier."
                label="Plan your first role"
              />

              <section className="card">
                <h2 id="selection-criteria-and-ownership-disclosure">Selection Criteria and Ownership Disclosure</h2>
                <Paragraphs items={guide.selection} />
              </section>

              <section className="card article-table-wrap" tabIndex={0} aria-label="Provider comparison table. Each row lists the site, the service offered, who it fits, one use case, and a first-party link.">
                <h2 id="provider-comparison-table">Provider Comparison Table</h2>
                <p><Inline text={guide.tableIntro} /></p>
                <table className="provider-table">
                  <thead>
                    <tr>
                      <th scope="col">Site</th>
                      <th scope="col">Service offered</th>
                      <th scope="col">Who it fits</th>
                      <th scope="col">Use case</th>
                      <th scope="col">First-party link</th>
                    </tr>
                  </thead>
                  <tbody>
                    {guide.tableRows.map((row) => (
                      <tr key={row.site}>
                        <td><strong>{row.site}</strong></td>
                        <td>{row.service}</td>
                        <td>{row.fit}</td>
                        <td>{row.useCase}</td>
                        <td><a href={row.url} target="_blank" rel="noreferrer">Visit site</a></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>

              <section className="card">
                <h2 id="ranked-profiles-and-verified-service-scope">Ranked Profiles and Verified Service Scope</h2>
                <p><Inline text={guide.rankedIntro} /></p>
                {guide.profiles.slice(0, 22).map((profile) => (
                  <div className="provider-profile" key={profile.heading}>
                    <h3>{profile.heading}</h3>
                    <Paragraphs items={profile.paragraphs} />
                  </div>
                ))}
                <BodyCta
                  position="middle"
                  eyebrow="Check the fit"
                  heading="A broad firm and a focused team solve different problems."
                  body="Use the table to match one task to one site. Then check scope, price, and terms directly with that site before you commit."
                  label="Review service scopes"
                />
                {guide.profiles.slice(22).map((profile) => (
                  <div className="provider-profile" key={profile.heading}>
                    <h3>{profile.heading}</h3>
                    <Paragraphs items={profile.paragraphs} />
                  </div>
                ))}
              </section>

              <section className="card">
                <h2 id="choosing-by-workflow-budget-and-handoff-needs">Choosing by Workflow, Budget and Handoff Needs</h2>
                <Paragraphs items={guide.choosing} />
              </section>

              <BodyCta
                position="bottom"
                eyebrow="Write the handoff"
                heading="Test one small task before you add more."
                body="Pick work with a clear start and end, name one owner, and check the first month with real examples."
                label="Prepare a staffing brief"
              />

              <section className="card" id="references" aria-label="References">
                <h2>References</h2>
                <p>Each link below goes to the first-party site named in the comparison table and profiles above. Access date: December 18, 2026.</p>
                <ol className="list numbered-sources provider-reference-list">
                  {referenceRows.map((row) => (
                    <li key={row.url}>
                      <a className="source-link" href={row.url} target="_blank" rel="noreferrer">{row.site}</a>: {row.service}
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          </div>
        </article>
        <CTA />
      </main>
      <Footer />
    </>
  );
}
