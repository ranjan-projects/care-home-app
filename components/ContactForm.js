"use client";

import { useState } from "react";
import styles from "./ContactForm.module.css";
import branchesData from "../data/branches.json";
import servicesData from "../data/services.json";

export default function ContactForm() {
  const [careFormSubmitted, setCareFormSubmitted] = useState(false);
  const [jobFormSubmitted, setJobFormSubmitted] = useState(false);
  const [fileName, setFileName] = useState("");

  const handleCareSubmit = (e) => {
    e.preventDefault();
    // Simulate API request
    setTimeout(() => {
      setCareFormSubmitted(true);
    }, 400);
  };

  const handleJobSubmit = (e) => {
    e.preventDefault();
    // Simulate API request
    setTimeout(() => {
      setJobFormSubmitted(true);
    }, 400);
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFileName(e.target.files[0].name);
    }
  };

  return (
    <section id="contact" className={styles.section}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <h2 className={styles.title}>Get In Touch With Our Team</h2>
          <p className={styles.subtitle}>
            Whether you want to discuss care options for a loved one or explore career opportunities with us, 
            submit your details below.
          </p>
        </div>

        <div className={styles.grid}>
          {/* Care Inquiry Card */}
          <div className={styles.formCard}>
            <h3 className={styles.cardTitle}>Arrange Care Services</h3>
            <p className={styles.cardSubtitle}>
              Request a free care needs assessment or get general home support pricing details.
            </p>

            {careFormSubmitted ? (
              <div className={styles.successMsg}>
                Thank you! Your care inquiry has been sent successfully. One of our regional coordinators will call you back within 24 hours.
              </div>
            ) : (
              <form onSubmit={handleCareSubmit}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Your Full Name</label>
                  <input type="text" className={styles.input} required placeholder="e.g. Margaret Smith" />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Email Address</label>
                  <input type="email" className={styles.input} required placeholder="e.g. margaret@example.com" />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Contact Phone Number</label>
                  <input type="tel" className={styles.input} required placeholder="e.g. 07123 456789" />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Nearest Branch Location</label>
                  <select className={styles.select} required defaultValue="">
                    <option value="" disabled>Select nearest branch...</option>
                    {branchesData.care.map((b) => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Required Type of Support</label>
                  <select className={styles.select} required defaultValue="">
                    <option value="" disabled>Select service package...</option>
                    {servicesData.map((s) => (
                      <option key={s.id} value={s.id}>{s.title}</option>
                    ))}
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Additional Care Details or Questions</label>
                  <textarea className={styles.textarea} placeholder="Tell us how we can help you or your family member..."></textarea>
                </div>

                <button type="submit" className={styles.btnSubmit}>
                  Send Care Inquiry
                </button>
              </form>
            )}
          </div>

          {/* Job Application / Careers Card */}
          <div id="careers" className={styles.formCard}>
            <h3 className={styles.cardTitle}>Join Our Care Team</h3>
            <p className={styles.cardSubtitle}>
              Apply for an open Care Assistant, Coordinator, or support role with Ranjan Care.
            </p>

            {jobFormSubmitted ? (
              <div className={styles.successMsg}>
                Application submitted! Thank you for applying. Our recruitment department will review your CV and contact you shortly.
              </div>
            ) : (
              <form onSubmit={handleJobSubmit}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Your Full Name</label>
                  <input type="text" className={styles.input} required placeholder="e.g. James Watson" />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Email Address</label>
                  <input type="email" className={styles.input} required placeholder="e.g. james@example.com" />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Contact Phone Number</label>
                  <input type="tel" className={styles.input} required placeholder="e.g. 07987 654321" />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Position of Interest</label>
                  <select className={styles.select} required defaultValue="">
                    <option value="" disabled>Select position...</option>
                    <option value="care-assistant">Care Assistant (Field-Based)</option>
                    <option value="care-coordinator">Care Coordinator (Office-Based)</option>
                    <option value="registered-manager">Registered Branch Manager</option>
                    <option value="other">Other Support Role</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Attach Your CV / Resume (PDF, Word)</label>
                  <div className={styles.fileUploadArea}>
                    <svg className={styles.uploadIcon} xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                      <polyline points="17 8 12 3 7 8"/>
                      <line x1="12" x2="12" y1="3" y2="15"/>
                    </svg>
                    <p className={styles.uploadText}>
                      {fileName ? <strong>{fileName}</strong> : <span><strong>Click to upload</strong> or drag and drop</span>}
                    </p>
                    <input type="file" className={styles.fileInput} accept=".pdf,.doc,.docx" onChange={handleFileChange} required />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Brief Statement or Cover Letter</label>
                  <textarea className={styles.textarea} placeholder="Tell us why you would be a great fit for Ranjan Care..."></textarea>
                </div>

                <button type="submit" className={styles.btnSubmit}>
                  Submit Job Application
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
