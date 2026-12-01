"use client";

import React, { useEffect, useState } from "react";
import Tab1 from "./pds/tab1";
import Tab2 from "./pds/tab2";
import Tab3 from "./pds/tab3";
import Tab4 from "./pds/tab4";

const draftKey = "csc-pds-revised-2025-draft";

// Changed: The controller keeps every sheet mounted for tab retention and four-page printing.
export default function PersonalDataSheet() {
  const [activePage, setActivePage] = useState(1);

  // Changed: Draft fields restore from localStorage and save as the user types.
  useEffect(() => {
    const restoreFields = () => {
      try {
        const saved = JSON.parse(window.localStorage.getItem(draftKey) || "{}");
        // Changed: Restore selects alongside text fields so dropdown values survive sheet changes.
        document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>("[data-pds-key]").forEach((field) => {
          if (Object.prototype.hasOwnProperty.call(saved, field.dataset.pdsKey || "")) {
            field.value = saved[field.dataset.pdsKey || ""];
          }
        });
      } catch {
        window.localStorage.removeItem(draftKey);
      }
    };

    const persistField = (event: Event) => {
      const field = event.target;
      // Changed: Persist native dropdown changes through the existing draft store.
      if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement || field instanceof HTMLSelectElement) || !field.dataset.pdsKey) return;
      try {
        const saved = JSON.parse(window.localStorage.getItem(draftKey) || "{}");
        saved[field.dataset.pdsKey] = field.value;
        window.localStorage.setItem(draftKey, JSON.stringify(saved));
      } catch {
        window.localStorage.removeItem(draftKey);
      }
    };

    restoreFields();
    document.addEventListener("input", persistField);
    document.addEventListener("change", persistField);
    window.addEventListener("pds-restore-fields", restoreFields);
    return () => {
      document.removeEventListener("input", persistField);
      document.removeEventListener("change", persistField);
      window.removeEventListener("pds-restore-fields", restoreFields);
    };
  }, []);

  const sheets = [<Tab1 key="1" />, <Tab2 key="2" />, <Tab3 key="3" />, <Tab4 key="4" />];

  return (
    <main className="pds-app">
      {/* Changed: Navy tabs expose each official sheet while keeping all form nodes mounted. */}
      <nav className="pds-tabs" role="tablist" aria-label="Personal Data Sheet pages">
        {[1, 2, 3, 4].map((page) => (
          <button key={page} type="button" role="tab" aria-selected={activePage === page} className="pds-tab-button" onClick={() => setActivePage(page)}>
            Sheet {page}
          </button>
        ))}
      </nav>
      {/* Changed: All four pages remain present for continuous editing and ordered printing. */}
      <div className="pds-document">
        {sheets.map((sheet, index) => (
          <div className="pds-tab" role="tabpanel" hidden={activePage !== index + 1} key={index}>{sheet}</div>
        ))}
      </div>
      {/* Changed: The single print action sends the complete four-sheet PDS to Save as PDF. */}
      <div className="pds-controls">
        <button className="pds-print-button" type="button" onClick={() => window.print()}>Save / Print PDF</button>
      </div>
    </main>
  );
}
