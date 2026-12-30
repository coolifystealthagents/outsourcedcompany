import type { Metadata } from 'next';
import { Fragment, type ReactNode } from 'react';
import { ArticleSidebar, type TocItem } from '../../article-sidebar';
import { bpoArticle } from '../../business-process-outsourcing-bpo';
import { CTA, Footer, Header, JsonLd } from '../../components';

const base = 'https://outsourcedcompany.com';
const pageUrl = `${base}/blog/${bpoArticle.slug}`;

const toc: TocItem[] = bpoArticle.sections
  .filter((section) => section.id !== 'references')
  .map((section) => ({ id: section.id, label: section.heading }));

export const metadata: Metadata = {
  title: bpoArticle.title,
  description: bpoArticle.excerpt,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: bpoArticle.title,
    description: bpoArticle.excerpt,
    url: pageUrl,
    type: 'article',
    publishedTime: bpoArticle.updated,
    modifiedTime: bpoArticle.updated,
    images: [bpoArticle.image],
  },
  twitter: {
    card: 'summary_large_image',
    title: bpoArticle.title,
    description: bpoArticle.excerpt,
    images: [bpoArticle.image],
  },
};

function Inline({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|(https?:\/\/[^\s)]+)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const href = match[2] ?? match[3];
    const label = match[1] ?? match[3];
    const external = !href.startsWith(`${base}/`);
    parts.push(
      <a
        key={`link-${key++}`}
        className="inline-link"
        href={href}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      >
        {label}
      </a>,
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts.map((part, index) => <Fragment key={index}>{part}</Fragment>)}</>;
}

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Article', 'BlogPosting'],
      headline: bpoArticle.title,
      description: bpoArticle.excerpt,
      image: `${base}${bpoArticle.image}`,
      url: pageUrl,
      datePublished: bpoArticle.updated,
      dateModified: bpoArticle.updated,
      author: { '@type': 'Organization', name: 'Outsourced Company', url: base },
      publisher: { '@type': 'Organization', name: 'Outsourced Company', url: base },
      mainEntityOfPage: pageUrl,
      citation: [
        'https://www.ibm.com/think/topics/business-process-outsourcing',
        'https://outsourcedcompany.com/services/back-office-operations',
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: base },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${base}/blog` },
        { '@type': 'ListItem', position: 3, name: bpoArticle.title, item: pageUrl },
      ],
    },
  ],
};

function BodyCta({ position, eyebrow, heading, body, label, href }: { position: 'top' | 'middle' | 'bottom'; eyebrow: string; heading: string; body: string; label: string; href: string }) {
  return (
    <aside className="article-rotating-banner provider-cta" data-article-banner data-banner-position={position} aria-label={heading}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{heading}</h2>
        <p>{body}</p>
      </div>
      <a className="article-cta-button" data-banner-cta href={href}>{label}</a>
    </aside>
  );
}

export default function BusinessProcessOutsourcingBpoPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="section">
        <JsonLd data={schema} />
        <article className="container guide-article provider-guide" data-article-marker={bpoArticle.marker}>
          <header className="provider-guide-hero">
            <div className="provider-guide-hero-copy">
              <p className="eyebrow">Business process outsourcing guide · Published <time dateTime={bpoArticle.updated}>December 29, 2026</time></p>
              <h1>{bpoArticle.title}</h1>
              <p className="lead">{bpoArticle.excerpt}</p>
            </div>
            <figure className="provider-guide-hero-figure">
              <img
                className="provider-guide-hero-image"
                src={bpoArticle.image}
                alt={bpoArticle.imageAlt}
                width="1200"
                height="630"
              />
            </figure>
          </header>

          <div className="article-layout">
            <ArticleSidebar
              items={toc}
              family="Blog guide"
              updated="December 29, 2026"
              related={[
                { href: '/services/back-office-operations', label: 'Back-office operations support' },
                { href: '/blog/how-to-compare-outsourcing-companies', label: 'How to compare outsourcing companies' },
                { href: '/services', label: 'Compare service scopes' },
              ]}
            />
            <div className="article-reading" data-article-body>
              <BodyCta
                position="top"
                eyebrow="Start with one task"
                heading="Name the work before you ask for a quote."
                body="Bring the repeat task, the tools it touches, and the person who checks the result. That short brief makes every provider conversation easier."
                label="Plan your first handoff"
                href="/contact-us"
              />
              {bpoArticle.sections.map((section, sectionIndex) => (
                <Fragment key={section.id}>
                  <section className="card">
                    <h2 id={section.id}>{section.heading}</h2>
                    {section.blocks.map((block, index) => {
                      if (block.kind === 'subheading') {
                        return <h3 id={block.id} key={`${section.id}-heading-${index}`}>{block.text}</h3>;
                      }
                      if (block.kind === 'list') {
                        return (
                          <ul className="list" key={`${section.id}-list-${index}`}>
                            {block.items.map((item) => <li key={item}><Inline text={item} /></li>)}
                          </ul>
                        );
                      }
                      return <p key={`${section.id}-paragraph-${index}`}><Inline text={block.text} /></p>;
                    })}
                  </section>
                  {sectionIndex === 3 ? (
                    <BodyCta
                      position="middle"
                      eyebrow="Check the fit"
                      heading="A small test beats a big promise."
                      body="Pick one clear task, set a few quality checks, and see how the handoff works in real life before you add more."
                      label="Review service scopes"
                      href="/services/back-office-operations"
                    />
                  ) : null}
                  {section.id === 'faq-common-misconceptions-about-bpo' ? (
                    <BodyCta
                      position="bottom"
                      eyebrow="Write the handoff"
                      heading="Start small, then grow with proof."
                      body="Share the task, the tools, and the rules for a first handoff. Check the first batch with real examples before you expand."
                      label="Prepare a staffing brief"
                      href="/contact-us"
                    />
                  ) : null}
                </Fragment>
              ))}
            </div>
          </div>
        </article>
        <CTA />
      </main>
      <Footer />
    </>
  );
}
