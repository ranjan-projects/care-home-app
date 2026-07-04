"use client";

import { useState } from "react";
import styles from "./TestimonialCarousel.module.css";

const testimonials = [
  {
    id: 1,
    stars: 5,
    text: "The level of care provided to my father was outstanding. The carers were patient, polite, and truly went above and beyond. We couldn't have asked for better support during his recovery.",
    author: "Margaret S.",
    relation: "Daughter of Care Recipient"
  },
  {
    id: 2,
    stars: 5,
    text: "Thanks to Ranjan Care, my mother can continue living independently in her cottage. The daily support visits give our family immense peace of mind. Their consistency is brilliant.",
    author: "David L.",
    relation: "Son of Care Recipient"
  },
  {
    id: 3,
    stars: 5,
    text: "The specialised dementia support care has made a world of difference for us. Our care assistant feels like a member of our own family now, bringing laughter and dignity to each visit.",
    author: "Sarah H.",
    relation: "Spouse of Care Recipient"
  }
];

export default function TestimonialCarousel() {
  const [currentIdx, setCurrentIdx] = useState(0);

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIdx((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const activeTestimonial = testimonials[currentIdx];

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <h2 className={styles.title}>What Families Say About Us</h2>
          <p className={styles.subtitle}>
            Read honest feedback and reviews from the families we support day in and day out.
          </p>
        </div>

        <div className={styles.carouselContainer}>
          <button className={`${styles.navButton} ${styles.btnPrev}`} onClick={handlePrev} aria-label="Previous testimonial">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>

          <div key={activeTestimonial.id} className={styles.card}>
            <div className={styles.stars}>
              {[...Array(activeTestimonial.stars)].map((_, i) => (
                <svg key={i} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
              ))}
            </div>

            <blockquote className={styles.quoteText}>
              “{activeTestimonial.text}”
            </blockquote>

            <cite className={styles.author}>{activeTestimonial.author}</cite>
            <span className={styles.relation}>{activeTestimonial.relation}</span>
          </div>

          <button className={`${styles.navButton} ${styles.btnNext}`} onClick={handleNext} aria-label="Next testimonial">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>

          <div className={styles.dots}>
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                className={`${styles.dot} ${idx === currentIdx ? styles.dotActive : ""}`}
                onClick={() => setCurrentIdx(idx)}
                aria-label={`Go to testimonial slide ${idx + 1}`}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
