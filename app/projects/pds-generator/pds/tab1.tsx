"use client";

import React, { useId, useLayoutEffect, useRef } from "react";
import { getCountryOptions } from "./country-options";

// Changed: Share one alphabetized country list between the form and its validation.
const countryOptions = getCountryOptions();

// Changed: Keep less common first-sheet fields contextual with compact label-based prompts.
function promptFromLabel(label: string) {
  const text = label.toLowerCase();
  if (/surname/.test(text)) return "e.g. Dela Cruz";
  if (/first name/.test(text)) return "e.g. Juan";
  if (/middle name/.test(text)) return "e.g. Santos";
  if (/extension|extn/.test(text)) return "e.g. Jr.";
  if (/citizenship/.test(text)) return "e.g. Filipino";
  if (/sex at birth/.test(text)) return "e.g. Female";
  if (/civil status/.test(text)) return "e.g. Single";
  if (/philhealth/.test(text)) return "Enter PhilHealth number";
  if (/agency employee/.test(text)) return "Enter employee number";
  if (/please indicate|details/.test(text)) return "Enter details";
  if (/date|from|to/.test(text)) return "MM/DD/YYYY";
  if (/address|place|city|province|barangay|street/.test(text)) return "e.g. Manila";
  if (/school/.test(text)) return "e.g. Manila Central School";
  if (/email/.test(text)) return "e.g. name@example.com";
  if (/telephone|mobile/.test(text)) return "e.g. 0917 123 4567";
  if (/height/.test(text)) return "e.g. 165 cm";
  if (/weight/.test(text)) return "e.g. 60 kg";
  if (/year|graduated/.test(text)) return "e.g. 2024";
  const labelText = text.replace(/^\s*\d+\.?\s*/, "").replace(/\([^)]*\)/g, "").trim();
  return labelText ? `Enter ${labelText.slice(0, 22)}` : "Enter information";
}
// Changed: Fields support persistent date and choice controls while retaining the printed cell style.
function Field({
  placeholder = "",
  className = "",
  kind = "text",
  options = [],
  ariaLabel,
}: {
  placeholder?: string;
  className?: string;
  kind?: "text" | "date" | "select";
  options?: string[];
  ariaLabel?: string;
}) {
  const fieldId = useId();
  const wrapper = useRef<HTMLDivElement>(null);
  // Changed: Fill unspecified prompts from the field's nearby label, including repeated education cells.
  useLayoutEffect(() => {
    if (placeholder || !wrapper.current || kind !== "text") return;
    const field = wrapper.current.querySelector("textarea");
    if (!field) return;
    let node: HTMLElement | null = wrapper.current;
    let label = "";
    while (node && !label) {
      let sibling = node.previousElementSibling as HTMLElement | null;
      while (sibling && !label) {
        if (!sibling.querySelector("textarea, input, select")) {
          const candidate = sibling.innerText || sibling.textContent || "";
          if (candidate.trim() && !/^\s*\d+\.?\s*$/.test(candidate)) label = candidate;
        }
        sibling = sibling.previousElementSibling as HTMLElement | null;
      }
      node = node.parentElement;
    }
    field.placeholder = promptFromLabel(label);
  }, [kind, placeholder]);
  const inputClass =
    "pds-field block min-h-5 w-full bg-white px-1 font-[Arial,sans-serif] text-[8pt] leading-tight outline-none";
  return (
    <div ref={wrapper} className={`relative min-w-0 ${className}`}>
      {kind === "select" ? (
        <select data-pds-key={fieldId} aria-label={ariaLabel} className={inputClass} defaultValue="">
          {/* Changed: Use a neutral, non-value prompt for dropdown fields. */}
          <option value="" disabled>Select an option</option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : kind === "date" ? (
        <input
          data-pds-key={fieldId}
          type="text"
          inputMode="numeric"
          placeholder="MM/DD/YYYY"
          className={inputClass}
        />
      ) : (
        <textarea
          data-pds-key={fieldId}
          placeholder={placeholder || "Enter information"}
          rows={1}
          onChange={(e) => {
            // Changed: Resize the field to accommodate wrapped text on screen.
            e.currentTarget.style.height = "auto";
            e.currentTarget.style.height = `${e.currentTarget.scrollHeight}px`;
          }}
          className="pds-field block min-h-5 w-full resize-none overflow-hidden bg-white px-1 font-[Arial,sans-serif] text-[8pt] leading-tight outline-none"
        />
      )}
    </div>
  );
}

// Changed: Section headings now use Arial 11pt, matching the requested document headings.
function Section({ children }: { children: React.ReactNode }) {
  return (
    <div className="border-y border-black bg-[#999999] px-1 py-0.5 font-[Arial,sans-serif] text-[11pt] font-bold italic text-white">
      {children}
    </div>
  );
}

// Changed: All form labels now use Arial 8pt and maintain consistent alignment.
function Label({
  children,
  className = "",
  align = "left",
}: {
  children: React.ReactNode;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`pds-label flex min-h-5 items-center ${
        align === "center" ? "justify-center text-center" : "justify-start"
      } border-black bg-gray-200 px-1 font-[Arial,sans-serif] text-[8pt] leading-tight ${className}`}
    >
      {children}
    </div>
  );
}

// Changed: Keep the original education levels and their order.
const educationRows = [
  "ELEMENTARY",
  "SECONDARY",
  "VOCATIONAL / TRADE COURSE",
  "COLLEGE",
  "GRADUATE STUDIES",
];
// Changed: Use a 14-column grid for the original PDS layout.
const formGridClass = "grid grid-cols-14";
// Changed: Page 1 is now an independent component so the main page can display it.
export default function Tab1() {
  return (
    <main className="mx-auto w-full overflow-x-auto pb-1 print:overflow-visible print:pb-0">
      {/* Changed: This sheet is measured and scaled during printing. */}
      <div
        id="pds-print-sheet"
        className="pds-sheet w-full border border-black font-[Arial,sans-serif] text-black print:border-0"
      >
        {/* Document heading */}
        <header className="relative border-b border-black px-1 pt-1">
          <div className="absolute left-1 top-0.5 font-[Arial,sans-serif] text-[8pt] font-bold italic leading-none">
            CS Form No. 21
            <div className="text-[7pt] font-normal">Revised 2026</div>
          </div>

          {/* Changed: Document heading is Arial 11pt. */}
          <h1 className="pt-2 text-center font-[Arial,sans-serif] text-[22pt] font-normal leading-tight">
            PERSONAL DATA SHEET
          </h1>

          <div className="mt-3 font-[Arial,sans-serif] text-[8pt] leading-[1.35]">
            <p className="font-bold italic">
              WARNING: Any misrepresentation made in the Personal Data Sheet and
              the Work Experience Sheet shall cause the filing of
              administrative/criminal case/s against the person concerned.
            </p>
            <p className="font-bold italic">
              READ THE ATTACHED GUIDE TO FILLING OUT THE PERSONAL DATA SHEET
              (PDS) BEFORE ACCOMPLISHING THE PDS FORM.
            </p>
            <p>
              Tick appropriate boxes (☐) and use separate sheet if necessary.
              Indicate N/A if not applicable. DO NOT ABBREVIATE.
            </p>
          </div>
        </header>

        {/* I. Personal Information */}
        <Section>I. PERSONAL INFORMATION</Section>

        {/* Changed: All fields and labels use Arial 8pt. */}
        <div className={formGridClass}>
          <Label className="col-span-1">1.</Label>
          <Label className="col-span-2">SURNAME</Label>
          <Field className="col-span-11 border-b border-l border-black" />

          <Label className="col-span-1">2.</Label>
          <Label className="col-span-2">FIRST NAME</Label>
          <Field className="col-span-8 border-l border-black" />
          <Label className="col-span-2 border-x">
            NAME EXTENSION (JR., SR.)
          </Label>
          <Field className="col-span-1" />

          <Label className="col-span-1 border-b"> </Label>
          <Label className="col-span-2 border-b">MIDDLE NAME</Label>
          <Field className="col-span-11 border-y border-l border-black" />

          <Label className="col-span-1 border-b">3.</Label>
          <Label className="col-span-2 border-b">
            DATE OF BIRTH
            <br />
            (dd/mm/yyyy)
          </Label>
          <Field
            kind="date"
            className="col-span-3 border-b border-x border-black"
          />
          <Label className="col-span-3 border-r">16. CITIZENSHIP</Label>
          <Field className="col-span-5" />

          <Label className="col-span-1 border-b">4.</Label>
          <Label className="col-span-2 border-b">PLACE OF BIRTH</Label>
          <Field className="col-span-3 border-b border-x border-black" />
          <Label className="col-span-3 border-r" align="center">
            If holder of dual citizenship,
          </Label>
          <div className="col-span-5 border-b border-black text-center">
            Pls. indicate country:
          </div>

          <Label className="col-span-1 border-b">5.</Label>
          <Label className="col-span-2 border-b">SEX AT BIRTH</Label>
          <Field
            kind="select"
            options={["Male", "Female"]}
            className="col-span-3 border-b border-x border-black"
          />
          <Label className="col-span-3 border-b border-r" align="center">
            please indicate the details.
          </Label>
          {/* Changed: The dual-citizenship details cell selects and persists a country. */}
          <Field
            kind="select"
            options={countryOptions.map(({ name }) => name)}
            ariaLabel="Dual citizenship country"
            className="col-span-5 border-b border-black"
          />

          <Label className="col-span-1 border-b">6.</Label>
          <Label className="col-span-2 border-b">CIVIL STATUS</Label>
          <Field
            kind="select"
            options={["Single", "Married", "Widowed", "Separated", "Other/s"]}
            className="col-span-3 border-b border-x border-black"
          />
          <Label className="col-span-2">17. RESIDENTIAL ADDRESS</Label>

          {/* Changed: Address fields keep their labels and compact row heights. */}
          <div className="col-span-3 flex flex-col">
            <Field className="shrink-0 border-b border-x border-black" />
            <div className="flex h-2 shrink-0 items-center justify-center border-b border-x border-black bg-gray-200 text-[6pt] italic leading-none">
              House/Block/Lot No.
            </div>
            <Field className="shrink-0 border-b border-x border-black" />
            <div className="flex h-2 shrink-0 items-center justify-center border-b border-x border-black bg-gray-200 text-[6pt] italic leading-none">
              Subdivision/Village
            </div>
          </div>

          {/* Changed: Street and barangay fields retain the original grid layout. */}
          <div className="col-span-3 flex flex-col">
            <Field className="shrink-0 border-b border-black" />
            <div className="flex h-2 shrink-0 items-center justify-center border-b border-black bg-gray-200 text-[6pt] italic leading-none">
              Street
            </div>
            <Field className="shrink-0 border-b border-black" />
            <div className="flex h-2 shrink-0 items-center justify-center border-b border-black bg-gray-200 text-[6pt] italic leading-none">
              Barangay
            </div>
          </div>

          <Label className="col-span-1 border-b">7.</Label>
          <Label className="col-span-2 border-b">HEIGHT (m)</Label>
          <Field className="col-span-3 border-b border-x border-black" />
          <Label className="col-span-2">{""}</Label>

          {/* Changed: City/municipality address field. */}
          <div className="col-span-3 flex min-h-7 flex-col">
            <Field className="shrink-0 border-b border-x border-black" />
            <div className="flex h-2 shrink-0 items-center justify-center border-b border-x border-black bg-gray-200 text-[6pt] italic leading-none">
              City/Municipality
            </div>
          </div>

          {/* Changed: Province address field. */}
          <div className="col-span-3 flex h-7 flex-col">
            <Field className="shrink-0 border-b border-black" />
            <div className="flex h-2 shrink-0 items-center justify-center border-b border-black bg-gray-200 text-[6pt] italic leading-none">
              Province
            </div>
          </div>

          <Label className="col-span-1 border-b">8.</Label>
          <Label className="col-span-2 border-b">WEIGHT (kg)</Label>
          <Field className="col-span-3 border-b border-x border-black" />
          <Label className="col-span-2 border-b">ZIP CODE</Label>
          <Field className="col-span-6 border-b border-l border-black" />

          <Label className="col-span-1 border-b">9.</Label>
          <Label className="col-span-2 border-b">BLOOD TYPE</Label>
          <Field className="col-span-3 border-b border-x border-black" />
          <Label className="col-span-2">18. PERMANENT ADDRESS</Label>

          {/* Changed: Permanent address house/block/lot field. */}
          <div className="col-span-3 flex min-h-7 flex-col">
            <Field className="shrink-0 border-b border-x border-black" />
            <div className="flex h-2 shrink-0 items-center justify-center border-b border-x border-black bg-gray-200 text-[6pt] italic leading-none">
              House/Block/Lot No.
            </div>
          </div>

          {/* Changed: Permanent address street field. */}
          <div className="col-span-3 flex h-7 flex-col">
            <Field className="shrink-0 border-b border-black" />
            <div className="flex h-2 shrink-0 items-center justify-center border-b border-black bg-gray-200 text-[6pt] italic leading-none">
              Street
            </div>
          </div>

          <Label className="col-span-1 border-b">10.</Label>
          <Label className="col-span-2 border-b">UMID ID NO.</Label>
          <Field className="col-span-3 border-b border-x border-black" />
          <Label className="col-span-2">{""}</Label>

          {/* Changed: Permanent address subdivision field. */}
          <div className="col-span-3 flex min-h-7 flex-col">
            <Field className="shrink-0 border-b border-x border-black" />
            <div className="flex h-2 shrink-0 items-center justify-center border-b border-x border-black bg-gray-200 text-[6pt] italic leading-none">
              Subdivision/Village
            </div>
          </div>

          {/* Changed: Permanent address barangay field. */}
          <div className="col-span-3 flex h-7 flex-col">
            <Field className="shrink-0 border-b border-black" />
            <div className="flex h-2 shrink-0 items-center justify-center border-b border-black bg-gray-200 text-[6pt] italic leading-none">
              Barangay
            </div>
          </div>

          <Label className="col-span-1 border-b">11.</Label>
          <Label className="col-span-2 border-b">PAG-IBIG ID NO.</Label>
          <Field className="col-span-3 border-b border-x border-black" />
          <Label className="col-span-2">{""}</Label>

          {/* Changed: Permanent address city/municipality field. */}
          <div className="col-span-3 flex min-h-7 flex-col">
            <Field className="shrink-0 border-b border-x border-black" />
            <div className="flex h-2 shrink-0 items-center justify-center border-b border-x border-black bg-gray-200 text-[6pt] italic leading-none">
              City/Municipality
            </div>
          </div>

          {/* Changed: Permanent address province field. */}
          <div className="col-span-3 flex h-7 flex-col">
            <Field className="shrink-0 border-b border-black" />
            <div className="flex h-2 shrink-0 items-center justify-center border-b border-black bg-gray-200 text-[6pt] italic leading-none">
              Province
            </div>
          </div>

          <Label className="col-span-1 border-b">12.</Label>
          <Label className="col-span-2 border-b">PHILHEALTH NO.</Label>
          <Field className="col-span-3 border-b border-x border-black" />
          <Label className="col-span-2 border-b">ZIP CODE</Label>
          <Field className="col-span-6 border-b border-l border-black" />

          <Label className="col-span-1 border-b">13.</Label>
          <Label className="col-span-2 border-b">PhilSys Number (PSN)</Label>
          <Field className="col-span-3 border-b border-x border-black" />
          <Label className="col-span-2 border-b">19. TELEPHONE NO.</Label>
          <Field className="col-span-6 border-b border-l border-black" />

          <Label className="col-span-1 border-b">14.</Label>
          <Label className="col-span-2 border-b">TIN NO.</Label>
          <Field className="col-span-3 border-b border-x border-black" />
          <Label className="col-span-2 border-b">20. MOBILE NO.</Label>
          <Field className="col-span-6 border-b border-l border-black" />

          <Label className="col-span-1 border-b">15.</Label>
          <Label className="col-span-2 border-b">AGENCY EMPLOYEE NO.</Label>
          <Field className="col-span-3 border-b border-x border-black" />
          <Label className="col-span-2 border-b">
            21. E-MAIL ADDRESS (if any)
          </Label>
          <Field className="col-span-6 border-b border-l border-black" />
        </div>

        {/* II. Family Background */}
        <Section>II. FAMILY BACKGROUND</Section>

        <div className={formGridClass}>
          <Label className="col-span-1">22.</Label>
          <Label className="col-span-2">SPOUSE&apos;S SURNAME</Label>
          <Field className="col-span-5 border-b border-x border-black" />
          <Label className="col-span-4 border-b">
            23. NAME OF CHILDREN (Write full name and list all)
          </Label>
          <Label className="col-span-2 border-b border-l" align="center">
            DATE OF BIRTH (dd/mm/yyyy)
          </Label>

          <Label className="col-span-1 border-b">{""}</Label>
          <Label className="col-span-2 border-b">FIRST NAME</Label>
          <Field className="col-span-3 border-b border-x border-black" />
          <Label className="col-span-1 border-b">NAME EXTN. (JR., SR)</Label>
          <Field className="col-span-1 border-b border-x border-black" />
          <Field className="col-span-4 border-b border-black" />
          <Field className="col-span-2 border-b border-l border-black" />

          <Label className="col-span-1 border-b">{""}</Label>
          <Label className="col-span-2 border-b">MIDDLE NAME</Label>
          <Field className="col-span-5 border-b border-x border-black" />
          <Field className="col-span-4 border-b border-black" />
          <Field className="col-span-2 border-b border-l border-black" />

          <Label className="col-span-1 border-b">{""}</Label>
          <Label className="col-span-2 border-b">OCCUPATION</Label>
          <Field className="col-span-5 border-b border-x border-black" />
          <Field className="col-span-4 border-b border-black" />
          <Field className="col-span-2 border-b border-l border-black" />

          <Label className="col-span-1 border-b">{""}</Label>
          <Label className="col-span-2 border-b">EMPLOYER/ BUSINESS NAME</Label>
          <Field className="col-span-5 border-b border-x border-black" />
          <Field className="col-span-4 border-b border-black" />
          <Field className="col-span-2 border-b border-l border-black" />

          <Label className="col-span-1 border-b">{""}</Label>
          <Label className="col-span-2 border-b">BUSINESS ADDRESS</Label>
          <Field className="col-span-5 border-b border-x border-black" />
          <Field className="col-span-4 border-b border-black" />
          <Field className="col-span-2 border-b border-l border-black" />

          <Label className="col-span-1 border-b">{""}</Label>
          <Label className="col-span-2 border-b">TELEPHONE NO.</Label>
          <Field className="col-span-5 border-b border-x border-black" />
          <Field className="col-span-4 border-b border-black" />
          <Field className="col-span-2 border-b border-l border-black" />

          <div className="col-span-8 border-r border-b border-black bg-gray-200 text-center font-[Arial,sans-serif] text-[8pt] font-bold italic text-red-600">
            (Continue on sheet C1 if necessary)
          </div>
          <Field className="col-span-4 border-b border-black" />
          <Field className="col-span-2 border-b border-l border-black" />

          <Label className="col-span-1">24.</Label>
          <Label className="col-span-2">FATHER&apos;S SURNAME</Label>
          <Field className="col-span-5 border-b border-x border-black" />
          <Field className="col-span-4 border-b border-black" />
          <Field className="col-span-2 border-b border-l border-black" />

          <Label className="col-span-1">{""}</Label>
          <Label className="col-span-2">FIRST NAME</Label>
          <Field className="col-span-5 border-b border-x border-black" />
          <Field className="col-span-4 border-b border-black" />
          <Field className="col-span-2 border-b border-l border-black" />

          <Label className="col-span-1 border-b">{""}</Label>
          <Label className="col-span-2 border-b">MIDDLE NAME</Label>
          <Field className="col-span-5 border-b border-x border-black" />
          <Field className="col-span-4 border-b border-black" />
          <Field className="col-span-2 border-b border-l border-black" />

          <Label className="col-span-1">25.</Label>
          <Label className="col-span-7 border-r">
            MOTHER&apos;S MAIDEN NAME
          </Label>
          <Field className="col-span-4 border-black" />
          <Field className="col-span-2 border-l border-black" />

          <Label className="col-span-1">{""}</Label>
          <Label className="col-span-2">SURNAME</Label>
          <Field className="col-span-5 border-y border-x border-black" />
          <Field className="col-span-4 border-y border-black" />
          <Field className="col-span-2 border-y border-l border-black" />

          <Label className="col-span-1">{""}</Label>
          <Label className="col-span-2">FIRST NAME</Label>
          <Field className="col-span-5 border-b border-x border-black" />
          <Field className="col-span-4 border-b border-black" />
          <Field className="col-span-2 border-b border-l border-black" />

          <Label className="col-span-1 border-b">{""}</Label>
          <Label className="col-span-2 border-b">MIDDLE NAME</Label>
          <Field className="col-span-5 border-b border-x border-black" />
          <div className="col-span-6 border-b border-black bg-gray-200 text-center font-[Arial,sans-serif] text-[8pt] font-bold italic text-red-600">
            (Continue on sheet C1 if necessary)
          </div>
        </div>

        {/* III. Educational Background */}
        <Section>III. EDUCATIONAL BACKGROUND</Section>

        <div className={formGridClass}>
          <Label className="col-span-1 border-b bg-gray-200">26.</Label>
          <Label className="col-span-2 border-r border-b border-black bg-gray-200 text-center font-bold">
            LEVEL
          </Label>
          <Label
            className="col-span-3 border-r border-b border-black p-1 text-center"
            align="center"
          >
            NAME OF SCHOOL
            <br />
            (Write in full)
          </Label>
          <Label
            className="col-span-3 border-r border-b border-black p-1 text-center"
            align="center"
          >
            BASIC EDUCATION/DEGREE/COURSE
            <br />
            (Write in full)
          </Label>

          {/* Changed: Attendance heading and From/To columns remain aligned. */}
          <div className="col-span-2 flex flex-col border-r border-b border-black text-center">
            <div className="flex flex-1 items-center justify-center px-0.5 text-[8pt] font-normal leading-tight">
              PERIOD OF ATTENDANCE (yyyy)
            </div>
            <div className="grid grid-cols-2 border-t border-black text-[8pt] leading-none">
              <div className="flex h-4 items-center justify-center border-black">
                From
              </div>
              <div className="flex h-4 items-center justify-center border-l border-black">
                To
              </div>
            </div>
          </div>

          <Label className="col-span-1 border-r border-b border-black text-center">
            HIGHEST LEVEL / UNITS EARNED
            <br />
            (if not graduated)
          </Label>
          <Label className="col-span-1 border-b border-r border-black text-center">
            YEAR GRADUATED
          </Label>
          <Label className="col-span-1 border-b border-black text-center">
            SCHOLARSHIP/ ACADEMIC HONORS RECEIVED
          </Label>

          {/* Changed: Education rows preserve their existing columns and proportions. */}
          {educationRows.map((level) => (
            <React.Fragment key={level}>
              <div className="col-span-3 flex items-center justify-center border-r border-b border-black px-1 text-center font-[Arial,sans-serif] text-[8pt]">
                {level}
              </div>
              {/* Changed: Give every repeated education field a clear column-specific example. */}
              <Field placeholder="Enter school name" className="col-span-3 border-r border-b border-black" />
              <Field placeholder="Enter degree or course" className="col-span-3 border-r border-b border-black" />
              <Field placeholder="e.g. 2018" className="col-span-1 border-r border-b border-black" />
              <Field placeholder="e.g. 2024" className="col-span-1 border-r border-b border-black" />
              <Field placeholder="Enter units earned" className="col-span-1 border-r border-b border-black" />
              <Field placeholder="e.g. 2024" className="col-span-1 border-r border-b border-black" />
              <Field placeholder="Enter honors" className="col-span-1 border-b border-black" />
            </React.Fragment>
          ))}
        </div>

        <div className="col-span-8 border-b border-black bg-gray-200 text-center font-[Arial,sans-serif] text-[8pt] font-bold italic text-red-600">
          (Continue on sheet C8 if necessary)
        </div>

        {/* Changed: Signature and date footer retain the existing layout. */}
        <div className="grid grid-cols-[17.13%_46.23%_12.05%_24.59%] border-b border-black">
          <div className="flex items-center justify-center border-r border-black py-3 font-[Arial,sans-serif] text-[8pt] font-bold italic">
            SIGNATURE
          </div>
          <div className="flex items-end justify-center border-r border-black pb-1 font-[Arial,sans-serif] text-[8pt] text-red-600">
            (e-signature/digital certificate)
          </div>
          <div className="flex items-center justify-center border-r border-black font-[Arial,sans-serif] text-[8pt] font-bold italic">
            DATE
          </div>
          <Field />
        </div>

        {/* Changed: Footer page information uses Arial 7pt. */}
        <div className="flex justify-end font-[Arial,sans-serif] text-[7pt] italic">
          CS FORM 212 (Revised 2025), Page 1 of 4
        </div>
      </div>
      {/* Changed: Shared controller now owns the all-pages print action and Folio styles. */}
    </main>
  );
}
