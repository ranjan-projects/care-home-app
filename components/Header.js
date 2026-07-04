"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import styles from "./Header.module.css";
import servicesData from "../data/services.json";
import branchesData from "../data/branches.json";

export default function Header() {
  const [activeDropdown, setActiveDropdown] = useState(null); // 'care', 'recruitment', 'services', or null
  const headerRef = useRef(null);

  // Close dropdowns on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleDropdown = (type) => {
    setActiveDropdown(activeDropdown === type ? null : type);
  };

  const getIconSvg = (iconName) => {
    const props = { width: 22, height: 22, stroke: "currentColor", strokeWidth: 2, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" };
    switch (iconName) {
      case "home":
        return (
          <svg xmlns="http://www.w3.org/2000/svg" {...props} viewBox="0 0 24 24">
            <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
        );
      case "smile":
        return (
          <svg xmlns="http://www.w3.org/2000/svg" {...props} viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10"/>
            <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
            <line x1="9" x2="9.01" y1="9" y2="9"/>
            <line x1="15" x2="15.01" y1="9" y2="9"/>
          </svg>
        );
      case "heart":
        return (
          <svg xmlns="http://www.w3.org/2000/svg" {...props} viewBox="0 0 24 24">
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
          </svg>
        );
      case "brain":
        return (
          <svg xmlns="http://www.w3.org/2000/svg" {...props} viewBox="0 0 24 24">
            <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.44 2.5 2.5 0 0 1 0-3.12 3 3 0 0 1 0-4.88 2.5 2.5 0 0 1 0-3.12A2.5 2.5 0 0 1 9.5 2Z"/>
            <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.44 2.5 2.5 0 0 0 0-3.12 3 3 0 0 0 0-4.88 2.5 2.5 0 0 0 0-3.12A2.5 2.5 0 0 0 14.5 2Z"/>
          </svg>
        );
      case "activity":
        return (
          <svg xmlns="http://www.w3.org/2000/svg" {...props} viewBox="0 0 24 24">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
          </svg>
        );
      default:
        return (
          <svg xmlns="http://www.w3.org/2000/svg" {...props} viewBox="0 0 24 24">
            <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/>
            <line x1="16" x2="2" y1="8" y2="22"/>
            <line x1="17.5" x2="15" y1="15" y2="17.5"/>
          </svg>
        );
    }
  };

  return (
    <header className={styles.header} ref={headerRef}>
      {/* Top bar with contact info */}
      <div className={styles.topBar}>
        <div className={`container ${styles.topContainer}`}>
          <Link href="#finder" className={styles.leftLink}>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <span>Find your local branch</span>
          </Link>

          <div className={styles.rightMenus}>
            {/* Home Care Dropdown */}
            <div className={`${styles.dropdownWrapper} ${activeDropdown === "care" ? styles.dropdownActive : ""}`}>
              <button className={styles.dropdownTrigger} onClick={() => toggleDropdown("care")}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <span>Home Care Hotline</span>
                <svg className={styles.dropdownIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
              <div className={styles.dropdownList}>
                {branchesData.care.map((b) => (
                  <div key={b.id} className={styles.dropdownItem}>
                    <span className={styles.branchLabel}>{b.name}</span>
                    <a href={`tel:${b.phone.replace(/\s+/g, "")}`} className={styles.branchPhone}>
                      {b.phone}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Recruitment Dropdown */}
            <div className={`${styles.dropdownWrapper} ${activeDropdown === "recruitment" ? styles.dropdownActive : ""}`}>
              <button className={styles.dropdownTrigger} onClick={() => toggleDropdown("recruitment")}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
                <span>Recruitment Hotline</span>
                <svg className={styles.dropdownIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
              <div className={styles.dropdownList}>
                {branchesData.recruitment.map((b) => (
                  <div key={b.id} className={styles.dropdownItem}>
                    <span className={styles.branchLabel}>{b.name}</span>
                    <a href={`tel:${b.phone.replace(/\s+/g, "")}`} className={styles.branchPhone}>
                      {b.phone}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className={styles.mainBar}>
        <div className={`container ${styles.mainContainer}`}>
          <Link href="/" className={styles.logo}>
            Ranjan<span className={styles.logoSpan}>Care</span>
          </Link>

          <nav>
            <ul className={styles.navLinks}>
              <li className={styles.navItem}>
                <Link href="/" className={styles.navAnchor}>Home</Link>
              </li>
              <li className={`${styles.navItem} ${activeDropdown === "services" ? styles.megaItemActive : ""}`}>
                <button className={styles.navAnchor} style={{ background: "none", border: "none", cursor: "pointer" }} onClick={() => toggleDropdown("services")}>
                  <span>Our Services</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "transform var(--transition-fast)", transform: activeDropdown === "services" ? "rotate(180deg)" : "none" }}>
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </button>
                <div className={styles.megaMenu}>
                  {servicesData.map((s) => (
                    <Link key={s.id} href={`/services#${s.id}`} className={styles.megaCard} onClick={() => setActiveDropdown(null)}>
                      <div className={styles.megaCardIcon}>{getIconSvg(s.icon)}</div>
                      <div className={styles.megaCardTitle}>
                        <span>{s.title}</span>
                        <svg className={styles.megaCardArrow} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12"/>
                          <polyline points="12 5 19 12 12 19"/>
                        </svg>
                      </div>
                      <p className={styles.megaCardDesc}>{s.description}</p>
                    </Link>
                  ))}
                </div>
              </li>
              <li className={styles.navItem}>
                <Link href="#careers" className={styles.navAnchor}>Careers</Link>
              </li>
              <li className={styles.navItem}>
                <Link href="#finder" className={styles.navAnchor}>Branches</Link>
              </li>
              <li className={styles.navItem}>
                <Link href="#contact" className={styles.navAnchor}>Contact Us</Link>
              </li>
            </ul>
          </nav>

          <button className={styles.mobileMenuToggle} aria-label="Toggle navigation menu">
            <span className={styles.burgerLine}></span>
            <span className={styles.burgerLine}></span>
            <span className={styles.burgerLine}></span>
          </button>
        </div>
      </div>
    </header>
  );
}
