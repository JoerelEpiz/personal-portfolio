"use client";

import React, { useCallback, useId, useLayoutEffect, useRef, useSyncExternalStore } from "react";

// Changed: Translate nearby form labels into short, field-specific entry examples.
function placeholderFor(label: string) {
  const text = label.toLowerCase();
  if (/date|from|to|valid until/.test(text)) return "MM/DD/YYYY";
  if (/surname/.test(text)) return "e.g. Dela Cruz";
  if (/first name|name of children|\bname\b/.test(text)) return "e.g. Juan";
  if (/middle name/.test(text)) return "e.g. Santos";
  if (/extension|extn/.test(text)) return "e.g. Jr.";
  if (/citizenship/.test(text)) return "e.g. Filipino";
  if (/sex at birth/.test(text)) return "e.g. Female";
  if (/civil status/.test(text)) return "e.g. Single";
  if (/philhealth/.test(text)) return "Enter PhilHealth number";
  if (/agency employee/.test(text)) return "Enter employee number";
  if (/please indicate|details/.test(text)) return "Enter details";
  if (/address|place/.test(text)) return "e.g. Manila";
  if (/email/.test(text)) return "e.g. name@example.com";
  if (/telephone|contact|mobile/.test(text)) return "e.g. 0917 123 4567";
  if (/hours|salary|rating|number|no\./.test(text)) return "Enter number";
  if (/yes|no|related|ever|member|person with/.test(text)) return "Select Yes or No";
  if (/school/.test(text)) return "e.g. Manila Central School";
  if (/position/.test(text)) return "e.g. Administrative Officer";
  if (/organization|agency|company|employer/.test(text)) return "Enter organization name";
  if (/duty|summary|details/.test(text)) return "Enter relevant details";
  // Changed: Keep uncommon table headers contextual while limiting prompt length.
  const labelText = text.replace(/^\s*\d+\.?\s*/, "").replace(/\([^)]*\)/g, "").trim();
  return labelText ? `Enter ${labelText.slice(0, 22)}` : "Enter information";
}

// Changed: Shared editable cells keep all four sheets visually consistent.
export function PdsField({ multiline = false, type = "text", placeholder, context }: { multiline?: boolean; type?: "text" | "date"; placeholder?: string; context?: string }) {
  const fieldId = useId();
  const wrap = useRef<HTMLSpanElement>(null);
  // Changed: Give unlabeled shared fields a meaningful prompt from their nearby label.
  useLayoutEffect(() => {
    if (placeholder || type === "date" || !wrap.current) return;
    const input = wrap.current.querySelector<HTMLInputElement | HTMLTextAreaElement>("input, textarea");
    if (!input) return;
    let node: HTMLElement | null = wrap.current;
    let label = context || "";
    while (node && !label) {
      let sibling = node.previousElementSibling as HTMLElement | null;
      while (sibling && !label) {
        if (!sibling.querySelector("input, textarea, select, button")) {
          const candidate = sibling.innerText || sibling.textContent || "";
          if (candidate.trim() && !/^\s*\d+\.?\s*$/.test(candidate)) label = candidate;
        }
        sibling = sibling.previousElementSibling as HTMLElement | null;
      }
      node = node.parentElement;
    }
    input.placeholder = placeholderFor(label);
  }, [context, placeholder, type]);
  const common = {
    "data-pds-key": fieldId,
    "aria-label": "Personal data field",
    className: "pds-input",
  };
  return <span ref={wrap} className="contents">{multiline ? <textarea {...common} rows={2} placeholder={placeholder || (context ? placeholderFor(context) : "Enter relevant details")} /> : <input {...common} type="text" inputMode={type === "date" ? "numeric" : undefined} placeholder={type === "date" ? (placeholder || "MM/DD/YYYY") : (placeholder || (context ? placeholderFor(context) : "Enter information"))} />}</span>;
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
            return <td key={col}><PdsField type={isDate ? "date" : "text"} context={header} /></td>;
          })}</tr>
        ))}</tbody>
      </table>
      {repeatable && <button className="pds-add-row" type="button" onClick={addRow}>Add row</button>}
    </>
  );
}

// Changed: Reusable bottom signature and date boxes appear on every PDS page.
export function PdsSignature() {
  return <div className="pds-signature"><b>SIGNATURE</b><span>(wet signature/e-signature/digital certificate)</span><b>DATE</b><PdsField placeholder="MM/DD/YYYY" /></div>;
}
