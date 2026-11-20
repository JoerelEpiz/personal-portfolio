"use client";

import React from "react";
import { PdsField, PdsTable } from "./form-parts";

// Changed: Sheet 3 is the editable Work Experience Sheet requested as a separate tab.
export default function Tab3() {
  return (
    <article className="pds-sheet">
      <header className="pds-page-heading">
        <div><b>Attachment to CS Form No. 212</b><br />Revised 2025</div>
        <strong>WORK EXPERIENCE SHEET</strong>
        <span>Include private employment. Start with your most recent work.</span>
      </header>
      <h2 className="pds-section">V. WORK EXPERIENCE</h2>
      <table className="pds-table pds-work-heading"><tbody><tr>
        <th colSpan={8}>28. WORK EXPERIENCE (Include private employment. Start from your recent work.)</th>
      </tr></tbody></table>
      <PdsTable repeatable rows={22} widths="7% 7% 18% 21% 12% 10% 12% 13%" headers={[
        "INCLUSIVE DATES From",
        "To",
        "POSITION TITLE (Write in full / Do not abbreviate)",
        "DEPARTMENT / AGENCY / OFFICE / COMPANY (Write in full)",
        "MONTHLY SALARY",
        "SALARY GRADE / STEP",
        "STATUS OF APPOINTMENT",
        "GOV'T SERVICE (Y/N)",
      ]} />
      {/* Changed: Includes a dedicated duties area for the official Work Experience Sheet narrative. */}
      <label className="pds-duties-label">SUMMARY OF ACTUAL DUTIES (Continue on separate sheet if necessary)<PdsField multiline /></label>
      <div className="pds-signature"><b>SIGNATURE</b><span>(wet signature/e-signature/digital certificate)</span><b>DATE</b><PdsField /></div>
      <div className="pds-page-footer">CS FORM 212 (Revised 2025), Work Experience Sheet</div>
    </article>
  );
}
