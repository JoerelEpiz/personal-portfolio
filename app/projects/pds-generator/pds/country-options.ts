import countries from "world-countries";

type CountryRecord = {
  cca3: string;
  name: { common: string };
};

export type CountryOption = { code: string; name: string };

// Changed: Normalize the installed ISO country dataset once for the PDS dropdown.
export function getCountryOptions(records: CountryRecord[] = countries): CountryOption[] {
  return records
    .map(({ cca3, name }) => ({ code: cca3, name: name.common }))
    .filter(({ code, name }) => Boolean(code && name))
    .sort((a, b) => a.name.localeCompare(b.name));
}
