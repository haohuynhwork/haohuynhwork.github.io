// ─────────────────────────────────────────────────────────────────────────────
//  Your personal details — the single place to edit them.
//  Everything on the site (header, footer, hero, contact, page title) reads
//  from here. Text that differs by language has { en, vi } versions.
// ─────────────────────────────────────────────────────────────────────────────
import type { Localized } from "@/lib/i18n";

export const me = {
  // Name
  fullName: "Huỳnh Chí Hào",
  // Full name per language. English uses Western order (given, middle, family) to match "Hao Huynh".
  displayName: { en: "Hao Chi Huynh", vi: "Huỳnh Chí Hào" } as Localized,
  shortName: { en: "Hao Huynh", vi: "Hào Huỳnh" } as Localized, // shown in the header and footer
  // Name in page titles. English uses the unaccented spelling so searches typed without accents match.
  titleName: { en: "Hao Huynh", vi: "Hào Huỳnh" } as Localized,
  givenName: "Hào", // first name, e.g. "Hao"
  middleName: "Chí", // e.g. "Chi"; leave "" if none
  familyName: "Huỳnh", // last name, e.g. "Huynh"
  nickname: { en: "Hao", vi: "Hào" } as Localized, // shown as "Hi, I'm …" in the hero; use "" for both to hide

  // Contact
  email: "haohuynh.work@gmail.com",
  phoneCode: "+84", // international dialling code
  phone: "900 000 000", // number without the dialling code
  showPhone: false, // set true to show the phone number in the contact section

  // Location
  address: { en: "", vi: "" } as Localized, // street address (optional, not shown publicly by default)
  city: { en: "Ho Chi Minh City", vi: "TP. Hồ Chí Minh" } as Localized,
  cityShort: { en: "HCMC", vi: "TP.HCM" } as Localized, // used where space is tight (phones)
  country: { en: "Vietnam", vi: "Việt Nam" } as Localized,
  countryCode: "VN", // ISO 3166-1 alpha-2
  timezone: "Asia/Ho_Chi_Minh",

  // Online
  website: import.meta.env.VITE_SITE_URL, // set in .env.local locally, and as a github-pages environment variable on GitHub for deploys
  links: {
    // The key is the button label.
    GitHub: "https://github.com/haohuynhwork",
    LinkedIn: "https://www.linkedin.com/in/hao-huynh-1a155b429/",
    Facebook: "https://www.facebook.com/profile.php?id=61592766149581",
    Telegram: "https://t.me/haohuynhtn",
    X: "https://x.com/haohuynhwork",
  },
} as const;

/** "+84 900 000 000" for display, "+84900000000" for tel: links. */
export const phoneDisplay = `${me.phoneCode} ${me.phone}`;
export const phoneHref = `tel:${me.phoneCode}${me.phone.replace(/\D/g, "")}`;

/** "Ho Chi Minh City, Vietnam" — or "HCMC, Vietnam" with short = true — in the current language. */
export const locationOf = (l: (v: Localized) => string, short = false) =>
  `${l(short ? me.cityShort : me.city)}, ${l(me.country)}`;
