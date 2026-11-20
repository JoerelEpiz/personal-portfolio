"use client";

import React, { useCallback, useId, useSyncExternalStore } from "react";

// Changed: Shared editable cells keep all four sheets visually consistent.
export function PdsField({ multiline = false, type = "text" }: { multiline?: boolean; type?: "text" | "date" }) {
  const fieldId = useId();
  const common = {
    "data-pds-key": fieldId,
    "aria-label": "Personal data field",
    className: "pds-input",
  };
  return multiline ? <textarea {...common} rows={2} /> : <input {...common} type="text" inputMode={type === "date" ? "numeric" : undefined} placeholder={type === "date" ? "dd/mm/yyyy" : undefined} />;
}

// Changed: Shared section bars match the compact gray CSC form headings.
export function PdsSection({ children }: { children: React.ReactNode }) {
  return <h2 className="pds-section">{children}</h2>;
}

// Changed: Sheet heading and footer identify each official numbered page.
export function PdsPageHeading() {
  return (
    <>
      <header className="pds-page-heading">
        <div><b>CS Form No. 212</b><br />Revised 2025</div>
        <strong>PERSONAL DATA SHEET</strong>
        <span>Print legibly. Indicate N/A if not applicable. DO NOT ABBREVIATE.</span>
      </header>
    </>
  );
}

// Changed: Reusable official table rows provide editable cells and optional extra entries.
export function PdsTable({
  headers,
  rows = 5,
  repeatable = false,
  widths,
}: {
  headers: string[];
  rows?: number;
  repeatable?: boolean;
  widths?: string;
}) {
  const rowStorageKey = `pds-row-count:${headers.join("|")}`;
  // Changed: Row counts use an external store so saved repeaters restore without effect-driven renders.
  const subscribe = useCallback((notify: () => void) => {
    window.addEventListener("pds-row-count", notify);
    return () => window.removeEventListener("pds-row-count", notify);
  }, []);
  const getRowCount = useCallback(() => {
    const savedCount = Number(window.localStorage.getItem(rowStorageKey));
    return Number.isFinite(savedCount) && savedCount >= rows ? savedCount : rows;
  }, [rowStorageKey, rows]);
  const rowCount = useSyncExternalStore(subscribe, getRowCount, () => rows);
  const addRow = () => {
    window.localStorage.setItem(rowStorageKey, String(rowCount + 1));
    window.dispatchEvent(new Event("pds-row-count"));
    window.dispatchEvent(new Event("pds-restore-fields"));
  };
  return (
    <>
      <table className="pds-table">
        {widths && <colgroup>{widths.split(" ").map((width, index) => <col key={index} style={{ width }} />)}</colgroup>}
        <thead><tr>{headers.map((header, index) => <th key={index}>{header}</th>)}</tr></thead>
        <tbody>{Array.from({ length: rowCount }, (_, row) => (
          <tr key={row}>{headers.map((header, col) => {
            const isDate = /date|valid until/i.test(header) || ["from", "to"].includes(header.trim().toLowerCase());
            return <td key={col}><PdsField type={isDate ? "date" : "text"} /></td>;
          })}</tr>
        ))}</tbody>
      </table>
      {repeatable && <button className="pds-add-row" type="button" onClick={addRow}>Add row</button>}
    </>
  );
}

// Changed: Reusable bottom signature and date boxes appear on every PDS page.
export function PdsSignature() {
  return <div className="pds-signature"><b>SIGNATURE</b><span>(wet signature/e-signature/digital certificate)</span><b>DATE</b><PdsField /></div>;
}
