import {
  getCountryCallingCode,
  isSupportedCountry,
  parsePhoneNumberFromString as parse,
} from "libphonenumber-js/min";

/**
 * A WhatsApp number as people type it, in full (+919876543210), by the numbering rules of the country chosen. Null
 * when nobody could be reached on it. For the server and the link maker: the rules weigh too much for the form's page.
 */
export function readNumber(typed: string, iso: string): string | null {
  if (!isSupportedCountry(iso)) return null;
  // "+44 (0)7400…": the 0 is for calls inside the country.
  const t = typed.replace(/\(0\)/g, " ").trim();
  // The code typed as well as chosen comes first. Germany's numbers are so varied that 49151… also passes for a local one.
  const digits = t.replace(/\D/g, "");
  const full = /^[\d\s().-]+$/.test(t) && !digits.startsWith("0") ? parse(`+${digits}`) : undefined;
  if (full?.isValid() && full.countryCallingCode === getCountryCallingCode(iso)) return full.number;
  const n = parse(t, iso);
  return n?.isValid() ? n.number : null;
}
