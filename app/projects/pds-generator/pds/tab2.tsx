"use client";

import React from "react";
import {
  PdsPageHeading,
  PdsSection,
  PdsSignature,
  PdsTable,
} from "./form-parts";

// Changed: Sheet 2 now contains the official eligibility and work history tables.
export default function Tab2() {
  return (
    <article className="pds-sheet">
      <PdsPageHeading />
      <PdsSection>IV. CIVIL SERVICE ELIGIBILITY</PdsSection>
      <p className="pds-note">
        Include eligibility for uniformed personnel and licenses under special
        laws.
      </p>
      <PdsTable
        repeatable
        rows={7}
        widths="28% 8% 15% 20% 14% 15%"
        headers={[
          "27. CAREER SERVICE / BOARD / BAR / SPECIAL LAW ELIGIBILITY",
          "RATING",
          "DATE OF EXAMINATION / CONFIRMATION",
          "PLACE OF EXAMINATION / CONFIRMATION",
          "LICENSE (if applicable) - NUMBER",
          "VALID UNTIL",
        ]}
      />
      <PdsSection>
        VI. 29. VOLUNTARY WORK OR INVOLVEMENT IN CIVIC / NON-GOVERNMENT / PEOPLE
        / VOLUNTARY ORGANIZATIONS
      </PdsSection>
      <PdsTable
        repeatable
        rows={5}
        widths="35% 14% 14% 12% 25%"
        headers={[
          "NAME & ADDRESS OF ORGANIZATION (Write in full)",
          "DATES From",
          "To",
          "NUMBER OF HOURS",
          "POSITION / NATURE OF WORK",
        ]}
      />
      <PdsSection>
        VII. 30. LEARNING AND DEVELOPMENT (L&D) INTERVENTIONS / TRAINING
        PROGRAMS ATTENDED
      </PdsSection>
      <PdsTable
        repeatable
        rows={7}
        widths="32% 13% 13% 9% 15% 18%"
        headers={[
          "TITLE OF LEARNING / TRAINING PROGRAM (Write in full)",
          "DATES From",
          "To",
          "HOURS",
          "TYPE OF L&D",
          "CONDUCTED / SPONSORED BY",
        ]}
      />
      <PdsSection>VIII. OTHER INFORMATION</PdsSection>
      <PdsTable
        repeatable
        rows={4}
        widths="34% 33% 33%"
        headers={[
          "31. SPECIAL SKILLS AND HOBBIES",
          "32. NON-ACADEMIC DISTINCTIONS / RECOGNITION",
          "33. MEMBERSHIP IN ASSOCIATION / ORGANIZATION",
        ]}
      />
      <PdsSignature />
      <div className="pds-page-footer">
        CS FORM 212 (Revised 2025), Page 2 of 4
      </div>
    </article>
  );
}
