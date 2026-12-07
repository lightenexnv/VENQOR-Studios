"use client";

/**
 * Fixed header: logo (left), centered links (desktop) with Services dropdown, burger (right).
 * Logo + links use mix-blend-mode: difference so they read on light and dark sections.
 * The burger opens a slide-in panel with large links, services list, address and socials.
 */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { SITE } from "@/content/site";
import { SERVICE_PAGES } from "@/content/services";
import RollLink from "@/components/ui/RollLink";
import styles from "./Nav.module.css";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const close = () => {
    setOpen(false);
    setMobileServicesOpen(false);
  };

  const openServicesMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };

  const scheduleCloseServicesMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setServicesOpen(false), 140);
  };

  return (
    <>
      <Link href="/#home" className={styles.logo} aria-label={`${SITE.brand} — home`}>
        <img src={SITE.logo} alt="" width={30} height={41} />
      </Link>

      <nav className={styles.links} aria-label="Primary">
        {SITE.nav.slice(0, 2).map((l) => (
          <RollLink key={l.href} href={l.href} className={styles.link} labelClassName="t-17">
            {l.label}
          </RollLink>
        ))}

        <div
          className={styles.dropdownTriggerWrap}
          onMouseEnter={openServicesMenu}
          onMouseLeave={scheduleCloseServicesMenu}
        >
          <RollLink
            href="/services"
            className={styles.link}
            labelClassName="t-17"
            onClick={() => setServicesOpen(false)}
          >
            Services
          </RollLink>
        </div>

        {SITE.nav.slice(2).map((l) => (
          <RollLink key={l.href} href={l.href} className={styles.link} labelClassName="t-17">
            {l.label}
          </RollLink>
        ))}
      </nav>

      {servicesOpen && (
        <div
          className={styles.servicesDropdown}
          role="region"
          aria-label="Services menu"
          onMouseEnter={openServicesMenu}
          onMouseLeave={scheduleCloseServicesMenu}
        >
          <div className={styles.dropdownHeader}>
            <Link href="/services" className={`t-13 ${styles.dropdownAll}`} onClick={() => setServicesOpen(false)}>
              All Services Hub &rarr;
            </Link>
          </div>
          <ul className={styles.dropdownGrid}>
            {SERVICE_PAGES.map((svc) => (
              <li key={svc.slug}>
                <Link
                  href={`/services/${svc.slug}`}
                  className={styles.dropdownItem}
                  onClick={() => setServicesOpen(false)}
                >
                  <span className="t-13">{svc.navLabel}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className={`${styles.menuWrap} ${open ? styles.isOpen : ""}`}>
        <AnimatePresence>
          {open && (
            <motion.div
              key="panel"
              id="site-menu"
              className={styles.panel}
              initial={{ x: "105%" }}
              animate={{ x: 0 }}
              exit={{ x: "105%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.7 }}
              role="dialog"
              aria-label="Menu"
            >
              <div className={styles.panelLinks}>
                {SITE.nav.slice(0, 2).map((l) => (
                  <RollLink key={l.href} href={l.href} labelClassName="t-28" onClick={close}>
                    {l.label}
                  </RollLink>
                ))}

                <div className={styles.panelServicesBlock}>
                  <div className={styles.panelServicesHead}>
                    <RollLink href="/services" labelClassName="t-28" onClick={close}>
                      Services
                    </RollLink>
                    <button
                      type="button"
                      className={`t-13 ${styles.panelToggle}`}
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((v) => !v)}
                    >
                      {mobileServicesOpen ? "[−]" : "[+]"}
                    </button>
                  </div>
                  {mobileServicesOpen && (
                    <ul className={styles.panelServicesList}>
                      <li>
                        <Link href="/services" className="t-13" onClick={close}>
                          All Services
                        </Link>
                      </li>
                      {SERVICE_PAGES.map((svc) => (
                        <li key={svc.slug}>
                          <Link href={`/services/${svc.slug}`} className="t-13" onClick={close}>
                            {svc.navLabel}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {SITE.nav.slice(2).map((l) => (
                  <RollLink key={l.href} href={l.href} labelClassName="t-28" onClick={close}>
                    {l.label}
                  </RollLink>
                ))}
              </div>
              <div className={styles.panelInfo}>
                <a href={SITE.contact.addressHref} target="_blank" rel="noreferrer" className="t-20">
                  {SITE.contact.address}
                </a>
                <a href={SITE.contact.phoneHref} className="t-20">
                  {SITE.contact.phone}
                </a>
              </div>
              <div className={styles.panelFollow}>
                <span className="t-20">{SITE.footer.follow}</span>
                <div className={styles.socials}>
                  {SITE.socials.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                      <img src={s.icon} alt="" width={30} height={30} />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          className={styles.burger}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={styles.burgerBg} aria-hidden />
          <span className={styles.bars} aria-hidden>
            <i />
            <i />
            <i />
          </span>
        </button>
      </div>

      {open && <button type="button" className={styles.scrim} aria-label="Close menu" onClick={close} />}
    </>
  );
}
