"use client";

import React, { useLayoutEffect, useRef } from "react";
import { CalendarDays } from "lucide-react";
import { useState } from "react";
import { getNames } from "country-list";

// Changed: Derive concise example prompts from each field's nearby printed label.
function placeholderFor(label: string) {
  const text = label.toLowerCase();
  if (/date|from|to/.test(text)) return "MM/DD/YYYY";
  if (/surname/.test(text)) return "Epiz";
  if (/first name/.test(text)) return "Joerel";
  if (/middle name/.test(text)) return "N/A";
  if (/extension|extn/.test(text)) return "Jr.";
  if (/citizenship/.test(text)) return "Filipino";
  if (/sex at birth/.test(text)) return "Male";
  if (/civil status/.test(text)) return "Single";
  if (/philhealth/.test(text)) return "12-025449197-2";
  if (/agency employee/.test(text)) return "25G3100067";
  if (/please indicate|details/.test(text)) return "Enter detailssss";
  if (/address|place|city|province|barangay|street/.test(text)) return "Manila";
  if (/height/.test(text)) return "165 cm";
  if (/weight/.test(text)) return "60 kg";
  if (/blood type/.test(text)) return "O+";
  if (/email/.test(text)) return "name@example.com";
  if (/telephone|mobile/.test(text)) return "0917 123 4567";
  if (/zip/.test(text)) return "1000";
  if (/id no|tin|number/.test(text)) return "Enter ID number";
  if (/school/.test(text)) return "Manila Central School";
  if (/year|graduated|attendance/.test(text)) return "2024";
  if (/occupation|degree|course|employer|business/.test(text))
    return "Enter relevant details";
  // Changed: Preserve context for less common printed labels without using a field-wide generic prompt.
  const labelText = text
    .replace(/^\s*\d+\.?\s*/, "")
    .replace(/\([^)]*\)/g, "")
    .trim();
  return labelText ? `Enter ${labelText.slice(0, 22)}` : "Enter information";
}

// Reusable form field with compact styling matching the official PDS.
// Auto-growing multiline field with Arial 10px text.
function Field({
  placeholder = "",
  className = "",
  type = "text",
}: {
  placeholder?: string;
  className?: string;
  type?: "text" | "date";
}) {
  const wrapper = useRef<HTMLDivElement>(null);
  // Changed: Apply a label-specific placeholder to every PDS text area without changing its dimensions.
  useLayoutEffect(() => {
    if (type === "date" || placeholder || !wrapper.current) return;
    const field = wrapper.current.querySelector("textarea");
    if (!field) return;
    let node: HTMLElement | null = wrapper.current;
    let label = "";
    while (node && !label) {
      let sibling = node.previousElementSibling as HTMLElement | null;
      while (sibling && !label) {
        if (!sibling.querySelector("textarea")) {
          const candidate = sibling.innerText || sibling.textContent || "";
          if (candidate.trim() && !/^\s*\d+\.?\s*$/.test(candidate))
            label = candidate;
        }
        sibling = sibling.previousElementSibling as HTMLElement | null;
      }
      node = node.parentElement;
    }
    field.placeholder = placeholderFor(label);
  }, [placeholder, type]);

  if (type === "date") {
    return <BirthDateField className={className} />;
  }

  return (
    // Changed: Vertically center placeholder and entered text while keeping them left-aligned.
    <div
      ref={wrapper}
      className={`relative min-w-0 flex items-center ${className}`}
    >
      <textarea
        placeholder={placeholder || "Enter information"}
        rows={1}
        wrap="soft"
        onChange={(e) => {
          e.currentTarget.style.height = "auto";
          e.currentTarget.style.height = `${e.currentTarget.scrollHeight}px`;
        }}
        className="block min-h-5 w-full resize-none overflow-hidden bg-white px-1 font-[Arial,sans-serif] text-[10px] leading-tight outline-none"
      />
    </div>
  );
}

function BirthDateField({ className }: { className: string }) {
  const [date, setDate] = useState({ day: "", month: "", year: "" });
  const [isoDate, setIsoDate] = useState("");
  const datePickerRef = useRef<HTMLInputElement>(null);

  function toISODate(parts: typeof date) {
    if (
      parts.day.length !== 2 ||
      parts.month.length !== 2 ||
      parts.year.length !== 4
    )
      return "";

    const day = Number(parts.day);
    const month = Number(parts.month);
    const year = Number(parts.year);
    const candidate = new Date(0);
    candidate.setUTCFullYear(year, month - 1, day);
    candidate.setUTCHours(0, 0, 0, 0);

    if (
      year < 1000 ||
      candidate.getUTCFullYear() !== year ||
      candidate.getUTCMonth() !== month - 1 ||
      candidate.getUTCDate() !== day
    ) {
      return "";
    }

    return `${parts.year}-${parts.month}-${parts.day}`;
  }

  function updatePart(part: keyof typeof date, rawValue: string) {
    const maxLength = part === "year" ? 4 : 2;
    const nextDate = {
      ...date,
      [part]: rawValue.replace(/\D/g, "").slice(0, maxLength),
    };
    setDate(nextDate);
    setIsoDate(toISODate(nextDate));
  }

  function openCalendar() {
    const picker = datePickerRef.current as
      | (HTMLInputElement & { showPicker?: () => void })
      | null;
    if (!picker) return;

    if (picker.showPicker) picker.showPicker();
    else picker.click();
  }

  function selectDate(value: string) {
    setIsoDate(value);
    const [year = "", month = "", day = ""] = value.split("-");
    setDate({ day, month, year });
  }

  return (
    <div className={`pds-birth-date-field ${className}`}>
      <input
        type="text"
        inputMode="numeric"
        aria-label="Day of birth"
        placeholder="DD"
        maxLength={2}
        value={date.day}
        onChange={(event) => updatePart("day", event.currentTarget.value)}
        className="pds-birth-date-segment"
      />
      <span aria-hidden="true" className="pds-birth-date-separator">
        /
      </span>
      <input
        type="text"
        inputMode="numeric"
        aria-label="Month of birth"
        placeholder="MM"
        maxLength={2}
        value={date.month}
        onChange={(event) => updatePart("month", event.currentTarget.value)}
        className="pds-birth-date-segment"
      />
      <span aria-hidden="true" className="pds-birth-date-separator">
        /
      </span>
      <input
        type="text"
        inputMode="numeric"
        aria-label="Year of birth"
        placeholder="YYYY"
        maxLength={4}
        value={date.year}
        onChange={(event) => updatePart("year", event.currentTarget.value)}
        className="pds-birth-date-segment"
      />
      <button
        type="button"
        aria-label="Choose date of birth from calendar"
        onClick={openCalendar}
        className="pds-birth-date-calendar"
      >
        <CalendarDays aria-hidden="true" className="h-3.5 w-3.5" />
      </button>
      <input
        ref={datePickerRef}
        type="date"
        tabIndex={-1}
        aria-hidden="true"
        value={isoDate}
        onChange={(event) => selectDate(event.currentTarget.value)}
        className="pds-native-date-picker"
      />
    </div>
  );
}

// Reusable gray section heading.
function Section({ children }: { children: React.ReactNode }) {
  return (
    <div className="border-y border-black bg-[#999999] px-1 py-0.5 text-[10px] font-bold italic text-white">
      {children}
    </div>
  );
}

// Reusable label supporting proper left or centered text alignment.
// Labels use consistent Arial 10px and expand vertically when text wraps.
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
      className={`flex min-h-5 items-center ${
        align === "center" ? "justify-center text-center" : "justify-start"
      } border-black bg-gray-200 px-1 font-[Arial,sans-serif] text-[10px] leading-tight ${className}`}
    >
      {children}
    </div>
  );
}

const educationRows = [
  "ELEMENTARY",
  "SECONDARY",
  "VOCATIONAL / TRADE COURSE",
  "COLLEGE",
  "GRADUATE STUDIES",
];

const formGridClass =
  "grid grid-cols-[2.94%_9.92%_4.27%_14.75%_4.84%_4.34%_7.87%_7.13%_7.30%_6.025%_6.025%_8.93%_7.30%_8.36%] text-[8px]";

export default function PersonalDataSheet() {
  return (
    <main className="pds-page-stage min-h-screen bg-[#eeeeee] px-2 py-4 sm:px-6 sm:py-6 print:bg-white print:p-0">
      {/* Changed: Stage the page responsively while preserving Folio page proportions. */}
      <div className="mx-auto w-full overflow-x-auto pb-1 print:overflow-visible print:pb-0">
        {/* Changed: Give the document Folio dimensions in view and print modes. */}
        <div className="pds-page mx-auto w-full min-w-180 max-w-204 bg-white p-2 shadow-lg sm:p-3 print:max-w-none print:min-w-0 print:p-0 print:shadow-none">
          <div className="w-full border border-black font-[Arial,sans-serif] text-black">
            {/* Document heading */}
            <header className="relative border-b border-black px-1 pt-1">
              <div className="absolute left-1 top-0.5 text-[9px] font-bold italic leading-none">
                CS Form No. 21
                <div className="text-[7px] font-normal">Revised 2026</div>
              </div>

              <h1 className="pt-2 text-center text-[20px] font-normal leading-tight">
                PERSONAL DATA SHEET
              </h1>

              <div className="mt-3 text-[8px] leading-[1.35]">
                {/* Changed: Retain italics and gray only the designated warning text. */}
                <p className=" font-bold italic">
                  WARNING: Any misrepresentation made in the Personal Data Sheet
                  and the Work Experience Sheet shall cause the filing of
                  administrative/criminal cases against the person concerned.
                </p>
                {/* Changed: Retain italics and gray only the designated instruction text. */}
                <p className="font-bold italic">
                  READ THE ATTACHED GUIDE TO FILLING OUT THE PERSONAL DATA SHEET
                  (PDS) BEFORE ACCOMPLISHING THE PDS FORM.
                </p>
                <p>
                  Tick appropriate boxes (✓) and use separate sheet if
                  necessary. Indicate N/A if not applicable. DO NOT ABBREVIATE.
                </p>
              </div>
            </header>

            {/* I. Personal Information */}
            <Section>I. PERSONAL INFORMATION</Section>

            {/* Let each grid row adapt to the height of its tallest cell. */}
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

              <Label className="col-span-1 border-b ">3.</Label>
              <Label className="col-span-2 border-b h-8">
                DATE OF BIRTH
                <br />
                (dd/mm/yyyy)
              </Label>

              <Field
                type="date"
                className="col-span-3 border-b border-x border-black !h-8"
              />
              <Label className="col-span-3 border-r">16. CITIZENSHIP</Label>
              <Field className="col-span-5 " />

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
              <Field className="col-span-3 border-b border-x border-black" />
              <Label className="col-span-3 border-b border-r" align="center">
                please indicate the details.
              </Label>
              <select className="col-span-5 border-b border-black bg-transparent w-full outline-none px-1">
                <option value=""></option>

                {getNames().map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>

              <Label className=" col-span-1 border-b">6.</Label>
              <Label className=" col-span-2 border-b">CIVIL STATUS</Label>
              <Field className=" col-span-3 border-b border-x border-black" />
              <Label className=" col-span-2">17. RESIDENTIAL ADDRESS</Label>
              {/* 20px input + 8px description = 28px total. */}
              <div className="col-span-3 flex  flex-col">
                <Field className="shrink-0 border-b border-x border-black" />
                <div className="flex h-2 shrink-0 items-center justify-center border-b border-x italic border-black text-[6px] leading-none bg-gray-200">
                  House/Block/Lot No.
                </div>
                <Field className="shrink-0 border-b border-x border-black" />
                <div className="flex h-2 shrink-0 items-center justify-center border-b border-x italic border-black text-[6px] leading-none bg-gray-200">
                  Subdivision/Village
                </div>
              </div>
              {/* Street address field. */}
              <div className="col-span-3 flex  flex-col">
                <Field className="shrink-0 border-b border-black" />
                <div className="flex h-2 shrink-0 items-center justify-center border-b italic border-black text-[6px] leading-none bg-gray-200">
                  Street
                </div>
                <Field className="shrink-0 border-b border-black" />
                <div className="flex h-2 shrink-0 items-center justify-center border-b italic border-black text-[6px] leading-none bg-gray-200">
                  Barangay
                </div>
              </div>

              <Label className="col-span-1 border-b">7.</Label>
              <Label className="col-span-2 border-b">HEIGHT (m)</Label>
              <Field className="col-span-3 border-b border-x border-black" />
              <Label className="col-span-2">{""}</Label>
              {/* 20px input + 8px description = 28px total. */}
              <div className="col-span-3 flex min-h-7 flex-col">
                <Field className="shrink-0 border-b border-x border-black" />
                <div className="flex h-2 shrink-0 items-center justify-center border-b border-x italic border-black text-[6px] leading-none bg-gray-200">
                  City/Municipality
                </div>
              </div>
              {/* Street address field. */}
              <div className="col-span-3 flex h-7 flex-col">
                <Field className="shrink-0 border-b border-black" />
                <div className="flex h-2 shrink-0 items-center justify-center border-b italic border-black text-[6px] leading-none bg-gray-200">
                  Province
                </div>
              </div>

              <Label className="col-span-1 border-b">8.</Label>
              <Label className="col-span-2 border-b">WEIGHT (kg)</Label>
              <Field className="col-span-3 border-b border-x border-black" />
              <Label className="col-span-2 border-b">ZIPE CODE</Label>
              <Field className="col-span-6 border-b border-l border-black" />

              <Label className="col-span-1 border-b">9.</Label>
              <Label className="col-span-2 border-b">BLOOD TYPE</Label>
              <Field className="col-span-3 border-b border-x border-black" />
              <Label className="col-span-2">18. PERMANENT ADDRESS</Label>
              {/* 20px input + 8px description = 28px total. */}
              <div className="col-span-3 flex min-h-7 flex-col">
                <Field className="shrink-0 border-b border-x border-black" />
                <div className="flex h-2 shrink-0 items-center justify-center border-b border-x italic border-black text-[6px] leading-none bg-gray-200">
                  House/Block/Lot No.
                </div>
              </div>
              {/* Street address field. */}
              <div className="col-span-3 flex h-7 flex-col">
                <Field className="shrink-0 border-b border-black" />
                <div className="flex h-2 shrink-0 items-center justify-center border-b italic border-black text-[6px] leading-none bg-gray-200">
                  Street
                </div>
              </div>

              <Label className="col-span-1 border-b">10.</Label>
              <Label className="col-span-2 border-b">UMID ID NO.</Label>
              <Field className="col-span-3 border-b border-x border-black" />
              <Label className="col-span-2">{""}</Label>
              {/* 20px input + 8px description = 28px total. */}
              <div className="col-span-3 flex min-h-7 flex-col">
                <Field className="shrink-0 border-b border-x border-black" />
                <div className="flex h-2 shrink-0 items-center justify-center border-b border-x italic border-black text-[6px] leading-none bg-gray-200">
                  Subdivision/Village
                </div>
              </div>
              {/* Street address field. */}
              <div className="col-span-3 flex h-7 flex-col">
                <Field className="shrink-0 border-b border-black" />
                <div className="flex h-2 shrink-0 items-center justify-center border-b italic border-black text-[6px] leading-none bg-gray-200">
                  Barangay
                </div>
              </div>

              <Label className="col-span-1 border-b">11.</Label>
              <Label className="col-span-2 border-b">PAG-IBIG ID NO.</Label>
              <Field className="col-span-3 border-b border-x border-black" />
              <Label className="col-span-2">{""}</Label>
              {/* 20px input + 8px description = 28px total. */}
              <div className="col-span-3 flex min-h-7 flex-col">
                <Field className="shrink-0 border-b border-x border-black" />
                <div className="flex h-2 shrink-0 items-center justify-center border-b border-x italic border-black text-[6px] leading-none bg-gray-200">
                  City/Municipality
                </div>
              </div>
              {/* Street address field. */}
              <div className="col-span-3 flex h-7 flex-col">
                <Field className="shrink-0 border-b border-black" />
                <div className="flex h-2 shrink-0 items-center justify-center border-b italic border-black text-[6px] leading-none bg-gray-200">
                  Province
                </div>
              </div>

              <Label className="col-span-1 border-b">12.</Label>
              <Label className="col-span-2 border-b">PHILHEALTH NO.</Label>
              <Field className="col-span-3 border-b border-x border-black" />
              <Label className="col-span-2 border-b">ZIP CODE</Label>
              <Field className="col-span-6 border-b border-l border-black" />

              <Label className="col-span-1 border-b">13.</Label>
              <Label className="col-span-2 border-b">
                PhilSys Card Number (PCN)
              </Label>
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
              <Label className="col-span-1 border-b">
                NAME EXTN. (JR., SR)
              </Label>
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
              <Label className="col-span-2 border-b">
                EMPLOYER/ BUSINESS NAME
              </Label>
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

              <div className="bg-gray-200 col-span-8 border-b border-black text-center text-[8px] font-bold italic text-red-600 border-r">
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
              <div className="bg-gray-200 col-span-6 border-b border-black text-center text-[8px] font-bold italic text-red-600">
                (Continue on sheet C1 if necessary)
              </div>
            </div>

            {/* III. Educational Background */}
            <Section>III. EDUCATIONAL BACKGROUND</Section>

            <div className={formGridClass}>
              <Label className="col-span-1 bg-gray-200 border-b">26.</Label>
              <Label className="col-span-2 bg-gray-200 border-r border-b border-black text-center font-bold">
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
              {/* Period of attendance: title on top, equal-width From and To cells at the bottom. */}
              <div className="col-span-2 flex flex-col border-r border-b border-black text-center">
                <div className="flex flex-1 items-center justify-center px-0.5 text-[7px] font-normal leading-tight">
                  PERIOD OF ATTENDANCE (yyyy)
                </div>

                {/* Equal-width bottom columns separated by a vertical border. */}
                <div className="grid grid-cols-2 border-t border-black text-[7px] leading-none">
                  <div className="flex h-4 items-center justify-center border- border-black">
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

              {educationRows.map((level) => (
                <React.Fragment key={level}>
                  <div className="flex col-span-3 items-center justify-center border-r border-b border-black px-1 text-center">
                    {level}
                  </div>
                  {/* Changed: Give each repeated education cell a prompt based on its column. */}
                  <Field
                    placeholder="Enter school name"
                    className="col-span-3 border-r border-b border-black"
                  />
                  <Field
                    placeholder="Enter degree or course"
                    className="col-span-3 border-r border-b border-black"
                  />
                  <Field
                    placeholder="2018"
                    className="col-span-1 border-r border-b border-black"
                  />
                  <Field
                    placeholder="2024"
                    className="col-span-1 border-r border-b border-black"
                  />
                  <Field
                    placeholder="Enter units earned"
                    className="col-span-1 border-r border-b border-black"
                  />
                  <Field
                    placeholder="2024"
                    className="col-span-1 border-r border-b border-black"
                  />
                  <Field
                    placeholder="Enter honors"
                    className="col-span-1 border-b border-black"
                  />
                </React.Fragment>
              ))}
            </div>

            <div className="bg-gray-200 col-span-8 border-b border-black text-center text-[8px] font-bold italic text-red-600">
              (Continue on sheet C8 if necessary)
            </div>

            {/* Signature and date footer */}
            <div className="grid grid-cols-[17.13%_46.23%_12.05%_24.59%] border-b border-black">
              <div className="flex items-center justify-center border-r border-black py-3 text-[10px] font-bold italic">
                SIGNATURE
              </div>
              <div className="flex items-end justify-center border-r border-black pb-1 text-[7px] text-red-600">
                (e-signature/digital certificate)
              </div>
              <div className="flex items-center justify-center border-r border-black text-[10px] font-bold italic">
                DATE
              </div>
              <Field />
            </div>

            {/* Document page information */}
            <div className="flex justify-end text-[7px] italic">
              CS FORM 212 (Revised 2026), Page 1 of 4
            </div>
          </div>
        </div>

        {/* Print controls are hidden when printing. */}
      </div>
      <div className="mx-auto mt-4 flex w-full max-w-[850px] justify-end print:hidden">
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded bg-black px-5 py-2 text-sm text-white hover:bg-neutral-700"
        >
          Print Personal Data Sheet
        </button>
      </div>
    </main>
  );
}
