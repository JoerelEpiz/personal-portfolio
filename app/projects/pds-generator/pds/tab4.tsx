"use client";

import React from "react";
import { PdsField, PdsPageHeading, PdsSection, PdsTable } from "./form-parts";

// Changed: Sheet 4 includes all official declarations, references, and sworn certification fields.
export default function Tab4() {
  const questions = [
    "34a. Are you related by consanguinity or affinity within the third degree to the appointing/recommending authority, chief of bureau/office, or immediate supervisor?",
    "34b. Are you related within the fourth degree (for Local Government Unit career employees)?",
    "35a. Have you ever been found guilty of any administrative offense?",
    "35b. Have you been criminally charged before any court? If YES, give date filed and status of case/s.",
    "36. Have you ever been convicted of any crime or violation of any law, decree, ordinance, or regulation by any court or tribunal?",
    "37. Have you ever been separated from service by resignation, retirement, dropped from rolls, dismissal, termination, end of term, finished contract, or phased out?",
    "38a. Have you been a candidate in a national or local election within the last year (except barangay election)?",
    "38b. Did you resign from government service within three months before the last election to campaign?",
    "39. Have you acquired immigrant or permanent resident status in another country? If YES, indicate country.",
    "40a. Are you a member of an Indigenous group? If YES, please specify.",
    "40b. Are you a person with disability? If YES, specify PWD ID No.",
    "40c. Are you a solo parent? If YES, specify ID No.",
  ];

  return (
    <article className="pds-sheet pds-sheet-four">
      <PdsPageHeading />
      <PdsSection>IX. QUESTIONS</PdsSection>
      <table className="pds-table pds-questions"><tbody>{questions.map((question) => (
        <tr key={question}>
          <th>{question}</th>
          {/* Changed: Prompt both decision fields and their explanation field with clear guidance. */}
          <td className="pds-yesno">YES <PdsField placeholder="Select Yes or No" /> NO <PdsField placeholder="Select Yes or No" /></td>
          <td>Details / ID No.<PdsField placeholder="Enter details or ID number" /></td>
        </tr>
      ))}</tbody></table>
      <PdsSection>41. REFERENCES (Person not related by consanguinity or affinity to applicant / appointee)</PdsSection>
      <PdsTable rows={3} widths="29% 41% 30%" headers={["NAME", "OFFICE / RESIDENTIAL ADDRESS", "CONTACT NO. AND / OR EMAIL"]} />
      <PdsSection>42. I DECLARE UNDER OATH</PdsSection>
      <p className="pds-declaration">I declare under oath that I have personally accomplished this Personal Data Sheet, which is a true, correct, and complete statement pursuant to the provisions of pertinent laws, rules, and regulations of the Republic of the Philippines. I authorize the agency head / authorized representative to verify / validate the contents stated herein. I agree that any misrepresentation made in this document and its attachments shall cause the filing of administrative / criminal case/s against me.</p>
      {/* Changed: Give each certification field a prompt that matches its printed label. */}
      <div className="pds-certification">
        <div className="pds-id-fields"><b>GOVERNMENT ISSUED ID (Passport, GSIS, SSS, PRC, Driver&apos;s License, etc.)</b><label>Government Issued ID<PdsField placeholder="e.g. Driver's License" /></label><label>ID / License / Passport No.<PdsField placeholder="Enter ID number" /></label><label>Date / Place of Issuance<PdsField placeholder="MM/DD/YYYY, city" /></label></div>
        <div className="pds-sign-box"><span>PHOTO<br />Passport-sized picture taken within last 6 months<br />4.5 cm × 3.5 cm</span></div>
        <div className="pds-sign-box"><span>Signature<br />(sign inside the box)</span><PdsField /></div>
        <div className="pds-sign-box"><span>Right Thumbmark</span></div>
      </div>
      {/* Changed: Add date and officiant examples to the oath fields. */}
      <div className="pds-date-oath"><label>Date Accomplished<PdsField placeholder="MM/DD/YYYY" /></label><span>SUBSCRIBED AND SWORN before me this __________, affiant exhibiting valid government ID shown above.</span><label>Person Administering Oath<PdsField placeholder="Enter name" /></label></div>
      <div className="pds-page-footer">CS FORM 212 (Revised 2025), Page 4 of 4</div>
    </article>
  );
}
