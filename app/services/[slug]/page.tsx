import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Cursor from "@/components/cursor/Cursor";
import { SITE } from "@/content/site";
import { SERVICE_PAGES, getServiceBySlug } from "@/content/services";
import styles from "../services.module.css";

export function generateStaticParams() {
  return SERVICE_PAGES.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const svc = getServiceBySlug(params.slug);
  if (!svc) return {};
  const url = `${SITE.domain}/services/${svc.slug}`;
  return {
    title: svc.metaTitle,
    description: svc.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: svc.metaTitle,
      description: svc.metaDescription,
      url,
      type: "website",
      images: [svc.image],
    },
  };
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const svc = getServiceBySlug(params.slug);
  if (!svc) notFound();

  const related = svc.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: svc.navLabel,
    description: svc.heroIntro,
    url: `${SITE.domain}/services/${svc.slug}`,
    provider: {
      "@type": "Organization",
      name: SITE.brand,
      url: SITE.domain,
      email: SITE.contact.email,
    },
    areaServed: "Worldwide",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: svc.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Nav />
      <main className={styles.page}>
        <article className={styles.article}>
          <Link href="/services" className={`t-13 ${styles.back}`}>
            &larr; All services
          </Link>
          <span className={`t-13 ${styles.eyebrow}`}>{svc.groupLabel}</span>
          <h1 className={`t-53 tb-38 ph-28 ${styles.title}`}>{svc.h1}</h1>
          <p className={`t-body20 ph-body ${styles.lead}`}>{svc.heroIntro}</p>

          <img src={svc.image} alt={svc.imageAlt} className={styles.cover} />

          <section className={styles.section} aria-labelledby="what-we-do">
            <h2 id="what-we-do" className={`t-35 tb-28 ph-24 ${styles.sectionTitle}`}>
              What We Do
            </h2>
            <ul className={styles.cardGrid}>
              {svc.whatWeDo.map((item) => (
                <li key={item} className={`t-body ${styles.cardCell}`}>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {svc.systems && svc.systems.length > 0 && (
            <section className={styles.section} aria-labelledby="automation-systems">
              <h2 id="automation-systems" className={`t-35 tb-28 ph-24 ${styles.sectionTitle}`}>
                Example Automation Systems We Build
              </h2>
              <div className={styles.systemsGrid}>
                {svc.systems.map((sys) => (
                  <div key={sys.title} className={styles.systemCard}>
                    <h3 className="t-20">{sys.title}</h3>
                    <p className={`t-body15 ${styles.systemSummary}`}>{sys.summary}</p>
                    <div className={styles.flowList} aria-label="Workflow steps">
                      {sys.flow.map((step, idx) => (
                        <span key={step} className="t-13">
                          <span className={styles.flowStep}>{step}</span>
                          {idx < sys.flow.length - 1 && <span className={styles.flowArrow}> &rarr; </span>}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className={styles.section} aria-labelledby="who-this-is-for">
            <h2 id="who-this-is-for" className={`t-35 tb-28 ph-24 ${styles.sectionTitle}`}>
              Who This Is For
            </h2>
            <ul className={styles.audienceList}>
              {svc.whoThisIsFor.map((item) => (
                <li key={item} className={`t-body ${styles.audienceItem}`}>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.section} aria-labelledby="how-we-work">
            <h2 id="how-we-work" className={`t-35 tb-28 ph-24 ${styles.sectionTitle}`}>
              How We Work
            </h2>
            <ol className={styles.steps}>
              {svc.howWeWork.map((step) => (
                <li key={step.n} className={styles.stepItem}>
                  <span className={`t-13 ${styles.stepN}`}>{step.n}</span>
                  <div>
                    <h3 className="t-20">{step.title}</h3>
                    <p className="t-body">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.section} aria-labelledby="service-faq">
            <h2 id="service-faq" className={`t-35 tb-28 ph-24 ${styles.sectionTitle}`}>
              Frequently Asked Questions
            </h2>
            <div className={styles.faqList}>
              {svc.faqs.map((faq) => (
                <details key={faq.q} className={styles.qa}>
                  <summary className="t-20">{faq.q}</summary>
                  <p className="t-body">{faq.a}</p>
                </details>
              ))}
            </div>
          </section>

          <div className={styles.cta}>
            <div className={styles.ctaCopy}>
              <h2 className="t-35 tb-28 ph-24">Start a {svc.navLabel} Project</h2>
              <p className={`t-body ${styles.ctaMuted}`}>
                Tell us your goals via our project form or email {SITE.contact.email} — we&apos;ll reply with scope and next steps.
              </p>
            </div>
            <div className={styles.ctaActions}>
              <Link href="/#contact" className={`t-btn ${styles.ctaBtn}`}>
                Start a project
              </Link>
              <a href={SITE.contact.emailHref} className={`t-13 ${styles.ctaMail}`}>
                {SITE.contact.email}
              </a>
            </div>
          </div>

          <section className={styles.section} aria-labelledby="related-services">
            <h2 id="related-services" className={`t-35 tb-28 ph-24 ${styles.sectionTitle}`}>
              Related Services
            </h2>
            <ul className={styles.relatedGrid}>
              {related.map((rel) => (
                <li key={rel.slug}>
                  <Link href={`/services/${rel.slug}`} className={styles.relatedCard}>
                    <span className="t-13">{rel.groupLabel}</span>
                    <span className="t-24 ph-20">{rel.navLabel} &rarr;</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className={styles.relatedCard}>
                  <span className="t-13">Complete Catalogue</span>
                  <span className="t-24 ph-20">All Services Hub &rarr;</span>
                </Link>
              </li>
            </ul>
          </section>
        </article>
      </main>
      <Footer />
      <Cursor />
    </>
  );
}
