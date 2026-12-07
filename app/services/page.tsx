import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Cursor from "@/components/cursor/Cursor";
import { SITE } from "@/content/site";
import { SERVICE_GROUPS, SERVICE_PAGES } from "@/content/services";
import styles from "./services.module.css";

export const metadata: Metadata = {
  title: "Services — Development, Creative, Marketing & AI Automation",
  description:
    "Explore VENQOR Studios services: website & mobile app development, video editing, 2D/3D motion, AI product photography, SEO, Meta Ads, and AI automation.",
  alternates: {
    canonical: `${SITE.domain}/services`,
  },
  openGraph: {
    title: "Services — VENQOR Studios",
    description:
      "End-to-end digital development, creative production, digital marketing, SEO, Meta Ads, and AI business automation.",
    url: `${SITE.domain}/services`,
    type: "website",
  },
};

export default function ServicesHubPage() {
  return (
    <>
      <Nav />
      <main className={styles.page}>
        <div className={styles.wrap}>
          <Link href="/" className={`t-13 ${styles.back}`}>
            &larr; Back to home
          </Link>
          <span className={`t-13 ${styles.eyebrow}`}>VENQOR STUDIOS — COMPLETE SERVICE CATALOGUE</span>
          <h1 className={`t-84 tb-53 ph-38 ${styles.title}`}>Services That Build, Market &amp; Automate Your Business</h1>
          <p className={`t-body20 ph-body ${styles.lead}`}>
            VENQOR Studios is a digital development, creative production, and business growth company. Led by CEO & Founder Neil Verma, our developer, QA testing, maintenance, creative production, marketing, and AI automation teams work as one unified unit — so your brand establishes, automates, and scales with one accountable partner.
          </p>

          <ul className={styles.hubGrid}>
            {SERVICE_GROUPS.map((group) => (
              <li key={group.id} className={styles.hubCard}>
                <img src={group.image} alt={group.title} className={styles.hubMedia} loading="lazy" />
                <div className={styles.hubBody}>
                  <span className={`t-13 ${styles.hubCode}`}>{group.code}</span>
                  <h2 className="t-28 ph-24">{group.title}</h2>
                  <p className="t-body">{group.description}</p>
                  <ul className={styles.hubHighlights}>
                    {group.highlights.map((h) => (
                      <li key={h} className="t-body15">
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className={styles.hubLinks}>
                    {group.links.map((lnk) => (
                      <Link key={lnk.slug} href={`/services/${lnk.slug}`} className={`t-13 ${styles.pillLink}`}>
                        {lnk.label} &rarr;
                      </Link>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <section className={styles.section} aria-labelledby="all-capabilities-heading">
            <h2 id="all-capabilities-heading" className={`t-38 tb-28 ph-24 ${styles.sectionTitle}`}>
              All 10 Dedicated Service Pages
            </h2>
            <ul className={styles.relatedGrid}>
              {SERVICE_PAGES.map((svc) => (
                <li key={svc.slug}>
                  <Link href={`/services/${svc.slug}`} className={styles.relatedCard}>
                    <span className="t-13">{svc.groupLabel}</span>
                    <span className="t-24 ph-20">{svc.navLabel} &rarr;</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <div className={styles.cta}>
            <div className={styles.ctaCopy}>
              <h2 className="t-35 tb-28 ph-24">Ready to establish, automate, or scale?</h2>
              <p className={`t-body ${styles.ctaMuted}`}>
                Share your goals and our development, creative, marketing, and automation teams will reply with scope and next steps.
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
        </div>
      </main>
      <Footer />
      <Cursor />
    </>
  );
}
