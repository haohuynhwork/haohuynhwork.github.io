import { useRouterState } from "@tanstack/react-router";
import { createContext, type ReactNode, useContext, useEffect } from "react";

export const LANGS = ["en", "vi"] as const;
export type Lang = (typeof LANGS)[number];
export const LANG_LABEL: Record<Lang, string> = { en: "EN", vi: "VI" };
export const LANG_NAME: Record<Lang, string> = {
  en: "English",
  vi: "Tiếng Việt",
};

/** A string with one value per language (for content in data.ts). */
export type Localized = Record<Lang, string>;

export const ui = {
  en: {
    nav: {
      home: "Home",
      work: "Work",
      about: "About",
      contact: "Contact",
      menu: "Menu",
    },
    theme: {
      label: "Theme",
      default: "Default",
      system: "Auto",
      light: "Light",
      dark: "Dark",
      change: "click to change",
    },
    lang: { switch: "Switch language" },
    hero: {
      viewWork: "View work",
      getInTouch: "Get in touch",
      greeting: "Hi, I’m",
    },
    home: {
      selectedWork: "Selected work",
      allProjects: "All projects →",
      about: "About",
      experience: "Experience",
      skills: "Skills",
      principles: "What I care about",
      passions: "Things I’m into",
      philosophy: "Philosophy",
      philosophySub: "A few rules I write code by.",
      seoTitle: "Keywords",
      seoText:
        "Hao Huynh is a software engineer and developer in Ho Chi Minh City: full-stack developer, backend developer, web developer, IT infrastructure and IT technician.",
      seoRoles: [
        "Software engineer",
        "Backend developer",
        "Full-stack developer",
        "Web developer",
        "IT infrastructure",
        "IT technician",
        "Dev in Ho Chi Minh City",
      ],
      ctaBefore: "Let’s build ",
      ctaEm: "something",
      ctaAfter: ".",
      ctaSub: "Open to freelance and full-time roles.",
    },
    projects: {
      title: "Work",
      allWork: "All work",
      visit: "Visit project",
      notFound: "Project not found",
      pageNotFound: "Page not found",
      back: "Back to work",
      tryIt: "Try it live",
    },
    subnet: {
      title: "Subnet calculator",
      intro:
        "Split an IPv4 network by subnet count, host count or VLSM. The math runs in Rust, compiled to WebAssembly.",
      address: "IP address",
      mask: "Subnet mask",
      maskHint: "24 or 255.255.255.0",
      modes: {
        count: "Subnets",
        hosts: "Hosts",
        vlsm: "VLSM",
        summarize: "Summarize",
      },
      qty: {
        count: "Number of subnets",
        hosts: "Hosts per subnet",
        vlsm: "Hosts per subnet, space-separated",
        summarize: "Networks to merge, space-separated",
      },
      examples: "Examples",
      loading: "Loading WebAssembly…",
      working: "How it was calculated",
      net: "Network",
      first: "First host",
      last: "Last host",
      broadcast: "Broadcast",
      netmask: "Netmask",
      wildcard: "Wildcard",
      usable: "Usable hosts",
      need: "Need",
      name: "Subnet",
      p: "prefix",
      m: "borrowed bits",
      n: "host bits",
      hop: "hop",
      octet: "octet",
      subnets: "subnets",
      block: "addresses each",
      merged: "Merged into",
      source: "Source on GitHub",
    },
    cursors: {
      title: "Cursors",
      intro:
        "Hover each box. Every CSS cursor keyword uses the Bibata Original Classic set.",
    },
    error: {
      title: "Something broke",
      body: "This page failed to load.",
      home: "Back to home",
    },
    now: "Now",
  },
  vi: {
    nav: {
      home: "Trang chủ",
      work: "Dự án",
      about: "Giới thiệu",
      contact: "Liên hệ",
      menu: "Menu",
    },
    theme: {
      label: "Giao diện",
      default: "Mặc định",
      system: "Tự động",
      light: "Sáng",
      dark: "Tối",
      change: "bấm để đổi",
    },
    lang: { switch: "Đổi ngôn ngữ" },
    hero: {
      viewWork: "Xem dự án",
      getInTouch: "Liên hệ với tôi",
      greeting: "Xin chào, tôi là",
    },
    home: {
      selectedWork: "Dự án tiêu biểu",
      allProjects: "Tất cả dự án →",
      about: "Giới thiệu",
      experience: "Kinh nghiệm",
      skills: "Kỹ năng",
      principles: "Điều tôi quan tâm",
      passions: "Điều tôi yêu thích",
      philosophy: "Triết lý",
      philosophySub: "Vài nguyên tắc tôi theo khi viết mã.",
      seoTitle: "Từ khóa",
      seoText:
        "Hào Huỳnh là kỹ sư phần mềm, lập trình viên tại TP. Hồ Chí Minh: lập trình viên full-stack, backend, web, hạ tầng IT và kỹ thuật viên IT.",
      seoRoles: [
        "Kỹ sư phần mềm",
        "Lập trình viên backend",
        "Lập trình viên full-stack",
        "Lập trình viên web",
        "Hạ tầng IT",
        "Kỹ thuật viên IT",
        "Developer tại TP.HCM",
      ],
      ctaBefore: "Cùng nhau xây dựng ",
      ctaEm: "điều gì đó",
      ctaAfter: ".",
      ctaSub: "Sẵn sàng cho công việc freelance và toàn thời gian.",
    },
    projects: {
      title: "Dự án",
      allWork: "Tất cả dự án",
      visit: "Xem dự án",
      notFound: "Không tìm thấy dự án",
      pageNotFound: "Không tìm thấy trang",
      back: "Quay lại danh sách",
      tryIt: "Dùng thử",
    },
    subnet: {
      title: "Chia mạng con",
      intro:
        "Chia mạng IPv4 theo số mạng, số host hoặc VLSM. Phần tính toán viết bằng Rust, biên dịch sang WebAssembly.",
      address: "Địa chỉ IP",
      mask: "Subnet mask",
      maskHint: "24 hoặc 255.255.255.0",
      modes: {
        count: "Số mạng",
        hosts: "Số host",
        vlsm: "VLSM",
        summarize: "Gộp mạng",
      },
      qty: {
        count: "Số mạng con",
        hosts: "Số host mỗi mạng",
        vlsm: "Số host mỗi mạng, cách nhau bởi dấu cách",
        summarize: "Các mạng cần gộp, cách nhau bởi dấu cách",
      },
      examples: "Ví dụ",
      loading: "Đang tải WebAssembly…",
      working: "Cách tính",
      net: "Mạng",
      first: "Host đầu",
      last: "Host cuối",
      broadcast: "Broadcast",
      netmask: "Netmask",
      wildcard: "Wildcard",
      usable: "Số host dùng được",
      need: "Cần",
      name: "Mạng",
      p: "prefix",
      m: "bit mượn",
      n: "bit host",
      hop: "bước nhảy",
      octet: "octet",
      subnets: "mạng con",
      block: "địa chỉ mỗi mạng",
      merged: "Gộp thành",
      source: "Mã nguồn trên GitHub",
    },
    cursors: {
      title: "Con trỏ",
      intro:
        "Di chuột qua từng ô. Mọi giá trị cursor trong CSS đều dùng bộ Bibata Original Classic.",
    },
    error: {
      title: "Đã xảy ra lỗi",
      body: "Trang này không tải được.",
      home: "Về trang chủ",
    },
    now: "Nay",
  },
} satisfies Record<Lang, unknown>;

type Dict = (typeof ui)["en"];

/** The language a URL is in: Vietnamese pages live under /vi, English at the root. */
export const langOf = (pathname: string): Lang =>
  pathname === "/vi" || pathname.startsWith("/vi/") ? "vi" : "en";

/** Prefix for links in a language: "" for English, "/vi" for Vietnamese. */
export const langPrefix = (lang: Lang) => (lang === "vi" ? "/vi" : "");

/** The same page in another language. */
export function switchLang(pathname: string, to: Lang) {
  const bare = langOf(pathname) === "vi" ? pathname.slice(3) || "/" : pathname;
  return to === "vi" ? (bare === "/" ? "/vi" : `/vi${bare}`) : bare;
}

/** Route params for links: keeps the current language's URL prefix. */
export const langParams = (lang: Lang) => ({
  lang: lang === "vi" ? ("vi" as const) : undefined,
});

const I18nContext = createContext<{
  lang: Lang;
  t: Dict;
  l: (v: Localized | string) => string;
  params: { lang: "vi" | undefined };
} | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  // The language comes from the URL, so prerendered pages are already in the right language.
  const lang = useRouterState({ select: (s) => langOf(s.location.pathname) });
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const l = (v: Localized | string) => (typeof v === "string" ? v : v[lang]);
  return (
    <I18nContext.Provider
      value={{ lang, t: ui[lang], l, params: langParams(lang) }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
