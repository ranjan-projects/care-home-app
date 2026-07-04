"use client";

import { useState } from "react";
import styles from "./BranchFinder.module.css";
import branchesData from "../data/branches.json";

export default function BranchFinder() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredBranches, setFilteredBranches] = useState(branchesData.care);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchQuery.trim().toLowerCase();
    
    if (!query) {
      setFilteredBranches(branchesData.care);
      return;
    }

    const filtered = branchesData.care.filter((branch) => {
      // Check name match
      const nameMatch = branch.name.toLowerCase().includes(query);
      
      // Check postcode match
      const postcodeMatch = branch.postcodes.some((postcode) => 
        postcode.toLowerCase().includes(query) || query.includes(postcode.toLowerCase())
      );

      return nameMatch || postcodeMatch;
    });

    setFilteredBranches(filtered);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    
    // Proactive live filtering as user types
    const query = value.trim().toLowerCase();
    if (!query) {
      setFilteredBranches(branchesData.care);
      return;
    }
    
    const filtered = branchesData.care.filter((branch) => {
      const nameMatch = branch.name.toLowerCase().includes(query);
      const postcodeMatch = branch.postcodes.some((postcode) => 
        postcode.toLowerCase().includes(query)
      );
      return nameMatch || postcodeMatch;
    });
    
    setFilteredBranches(filtered);
  };

  return (
    <div id="finder" className={styles.finderSection}>
      <h2 className={styles.title}>Find Your Local Care Branch</h2>
      <p className={styles.subtitle}>
        Enter your city, area, or postcode to locate the nearest Ranjan Care coordinator.
      </p>

      <form onSubmit={handleSearch} className={styles.searchForm}>
        <div className={styles.inputWrapper}>
          <svg className={styles.inputIcon} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.3-4.3"/>
          </svg>
          <input
            type="text"
            className={styles.input}
            placeholder="e.g. Edinburgh, Glasgow, DD2, G1..."
            value={searchQuery}
            onChange={handleInputChange}
          />
        </div>
        <button type="submit" className={styles.searchButton}>
          Search
        </button>
      </form>

      <div className={styles.resultsGrid}>
        {filteredBranches.length > 0 ? (
          filteredBranches.map((branch) => (
            <div key={branch.id} className={styles.branchCard}>
              <h3 className={styles.branchName}>{branch.name}</h3>
              
              <div className={styles.detailRow}>
                <svg className={styles.detailIcon} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>{branch.address}</span>
              </div>

              <div className={styles.detailRow}>
                <svg className={styles.detailIcon} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
                <span>{branch.email}</span>
              </div>

              <div className={styles.detailRow}>
                <svg className={styles.detailIcon} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <strong>{branch.phone}</strong>
              </div>

              <div className={styles.cardActions}>
                <a href={`tel:${branch.phone.replace(/\s+/g, "")}`} className={styles.btnCall}>
                  Call Branch
                </a>
                <a href={`mailto:${branch.email}`} className={styles.btnEmail}>
                  Email Us
                </a>
              </div>
            </div>
          ))
        ) : (
          <div className={styles.noResults}>
            No local branch found matching "{searchQuery}". Please try another search or call our central support hotline.
          </div>
        )}
      </div>
    </div>
  );
}
