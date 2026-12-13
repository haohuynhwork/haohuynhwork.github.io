import { me } from "@/config/me";
import { profile } from "@/lib/data";
import type { Lang } from "@/lib/i18n";
import { absolute } from "@/lib/seo";

/** Every way people write the name, with and without Vietnamese accents and in both orders. */
const nameVariants = [
  "Hào Huỳnh",
  "Huỳnh Hào",
  "Hao Huynh",
  "Huynh Hao",
  "Huynh Chi Hao",
];

/** Roles people search for, per language. */
const roles = {
  en: [
    "Software Engineer",
    "Software Developer",
    "Full-stack Developer",
    "Backend Developer",
    "IT Infrastructure Engineer",
  ],
  vi: [
    "Kỹ sư phần mềm",
    "Lập trình viên phần mềm",
    "Lập trình viên Full-stack",
    "Lập trình viên Backend",
    "Kỹ sư hạ tầng IT",
  ],
};

/** JSON-LD for the home page, so search engines connect the name, role and profiles to this site. */
export const structuredData = (lang: Lang) => [
  // Google reads the site name it shows above the URL in results from this (home page only).
  {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: me.titleName.en,
      alternateName: [
        me.fullName,
        ...nameVariants.filter((n) => n !== me.titleName.en),
      ],
      url: absolute("/"),
    }),
  },
  {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Person",
      name: me.fullName,
      alternateName: nameVariants,
      givenName: me.givenName,
      ...(me.middleName && { additionalName: me.middleName }),
      familyName: me.familyName,
      jobTitle: profile.role[lang],
      hasOccupation: roles[lang].map((name) => ({
        "@type": "Occupation",
        name,
      })),
      knowsAbout: [
        "Full-stack development",
        "Backend development",
        "Java",
        "Spring Boot",
        "Go",
        "Python",
        "TypeScript",
        "React",
        "PostgreSQL",
        "Docker",
      ],
      description: profile.tagline[lang].replace("\n", " "),
      url: absolute(lang === "vi" ? "/vi" : "/"),
      image: absolute("/og.png"),
      email: `mailto:${me.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: me.city[lang],
        addressCountry: me.countryCode,
      },
      sameAs: Object.values(me.links),
    }),
  },
];
