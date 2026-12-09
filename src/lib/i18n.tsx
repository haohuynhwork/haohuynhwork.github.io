import { createContext, type ReactNode, useContext, useEffect, useState } from "react";

export const LANGS = ["en", "vi"] as const;
export type Lang = (typeof LANGS)[number];
export const LANG_LABEL: Record<Lang, string> = { en: "EN", vi: "VI" };
export const LANG_NAME: Record<Lang, string> = { en: "English", vi: "Tiếng Việt" };

/** A string with one value per language (for content in data.ts). */
export type Localized = Record<Lang, string>;

const ui = {
  en: {
    nav: { work: "Work", about: "About", contact: "Contact", menu: "Menu" },
    theme: { label: "Theme", system: "Auto", light: "Light", dark: "Dark", change: "click to change" },
    bg: { label: "Background", switch: "Switch background", mesh: "Mesh", conic: "Conic", grid: "Grid", sunset: "Sunset" },
    style: { open: "Style: background, text gradient" },
    grad: { label: "Text gradient", switch: "Switch text gradient", ember: "Ember", sunset: "Sunset glow", copper: "Copper", espresso: "Espresso", original: "Original" },
    lang: { switch: "Switch language" },
    hero: { viewWork: "View work", getInTouch: "Get in touch", greeting: "Hi, I’m" },
    home: {
      selectedWork: "Selected work",
      allProjects: "All projects →",
      about: "About",
      experience: "Experience",
      skills: "Skills",
      ctaBefore: "Let’s build ",
      ctaEm: "something",
      ctaAfter: ".",
      ctaSub: "Open to freelance and full-time roles.",
    },
    projects: { title: "Work", allWork: "All work", visit: "Visit project", notFound: "Project not found", back: "Back to work", tryIt: "Try it live" },
    subnet: {
      title: "Subnet calculator",
      intro: "Split an IPv4 network by subnet count, host count or VLSM. The math runs in Rust, compiled to WebAssembly.",
      address: "IP address", mask: "Subnet mask", maskHint: "24 or 255.255.255.0",
      modes: { count: "Subnets", hosts: "Hosts", vlsm: "VLSM", summarize: "Summarize" },
      qty: { count: "Number of subnets", hosts: "Hosts per subnet", vlsm: "Hosts per subnet, space-separated", summarize: "Networks to merge, space-separated" },
      examples: "Examples", loading: "Loading WebAssembly…",
      working: "How it was calculated", net: "Network", first: "First host", last: "Last host", broadcast: "Broadcast",
      netmask: "Netmask", wildcard: "Wildcard", usable: "Usable hosts", need: "Need", name: "Subnet",
      p: "prefix", m: "borrowed bits", n: "host bits", hop: "hop", octet: "octet", subnets: "subnets", block: "addresses each",
      merged: "Merged into", source: "Source on GitHub",
    },
    cursors: { title: "Cursors", intro: "Hover each box. Every CSS cursor keyword uses the Bibata Original Classic set." },
    footer: { built: "Built with TanStack, shadcn/ui & Tailwind" },
    now: "Now",
  },
  vi: {
    nav: { work: "Dự án", about: "Giới thiệu", contact: "Liên hệ", menu: "Menu" },
    theme: { label: "Giao diện", system: "Tự động", light: "Sáng", dark: "Tối", change: "bấm để đổi" },
    bg: { label: "Nền", switch: "Đổi hình nền", mesh: "Lưới màu", conic: "Vòng xoáy", grid: "Ô lưới", sunset: "Hoàng hôn" },
    style: { open: "Phong cách: nền, màu chữ" },
    grad: { label: "Màu chữ chuyển sắc", switch: "Đổi màu chữ chuyển sắc", ember: "Than hồng", sunset: "Hoàng hôn", copper: "Đồng", espresso: "Cà phê", original: "Nguyên bản" },
    lang: { switch: "Đổi ngôn ngữ" },
    hero: { viewWork: "Xem dự án", getInTouch: "Liên hệ với tôi", greeting: "Xin chào, mình là" },
    home: {
      selectedWork: "Dự án tiêu biểu",
      allProjects: "Tất cả dự án →",
      about: "Giới thiệu",
      experience: "Kinh nghiệm",
      skills: "Kỹ năng",
      ctaBefore: "Cùng nhau xây dựng ",
      ctaEm: "điều gì đó",
      ctaAfter: ".",
      ctaSub: "Sẵn sàng cho công việc freelance và toàn thời gian.",
    },
    projects: { title: "Dự án", allWork: "Tất cả dự án", visit: "Xem dự án", notFound: "Không tìm thấy dự án", back: "Quay lại danh sách", tryIt: "Dùng thử" },
    subnet: {
      title: "Chia mạng con",
      intro: "Chia mạng IPv4 theo số mạng, số host hoặc VLSM. Phần tính toán viết bằng Rust, biên dịch sang WebAssembly.",
      address: "Địa chỉ IP", mask: "Subnet mask", maskHint: "24 hoặc 255.255.255.0",
      modes: { count: "Số mạng", hosts: "Số host", vlsm: "VLSM", summarize: "Gộp mạng" },
      qty: { count: "Số mạng con", hosts: "Số host mỗi mạng", vlsm: "Số host mỗi mạng, cách nhau bởi dấu cách", summarize: "Các mạng cần gộp, cách nhau bởi dấu cách" },
      examples: "Ví dụ", loading: "Đang tải WebAssembly…",
      working: "Cách tính", net: "Mạng", first: "Host đầu", last: "Host cuối", broadcast: "Broadcast",
      netmask: "Netmask", wildcard: "Wildcard", usable: "Số host dùng được", need: "Cần", name: "Mạng",
      p: "prefix", m: "bit mượn", n: "bit host", hop: "bước nhảy", octet: "octet", subnets: "mạng con", block: "địa chỉ mỗi mạng",
      merged: "Gộp thành", source: "Mã nguồn trên GitHub",
    },
    cursors: { title: "Con trỏ", intro: "Di chuột qua từng ô. Mọi giá trị cursor trong CSS đều dùng bộ Bibata Original Classic." },
    footer: { built: "Xây dựng với TanStack, shadcn/ui & Tailwind" },
    now: "Nay",
  },
} satisfies Record<Lang, unknown>;

type Dict = (typeof ui)["en"];

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "vi") return saved;
  } catch {}
  return typeof navigator !== "undefined" && navigator.language.toLowerCase().startsWith("vi") ? "vi" : "en";
}

const I18nContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
  l: (v: Localized | string) => string;
} | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("lang", lang); } catch {}
  }, [lang]);
  const l = (v: Localized | string) => (typeof v === "string" ? v : v[lang]);
  return <I18nContext.Provider value={{ lang, setLang, t: ui[lang], l }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
