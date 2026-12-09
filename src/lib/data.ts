// Edit this file to make the portfolio yours.
// Personal details (name, email, phone, location, links) live in src/config/me.ts.
// Text shown to visitors has an English (en) and Vietnamese (vi) version.
import type { Localized } from "@/lib/i18n";

/** A slide in a project's gallery. Files live in src/media/<slug>/ (paths resolved by lib/media.ts). */
export type Media =
  | { type: "video"; src: string; poster: string; caption: Localized }
  | { type: "image"; src: string; caption: Localized };

const media = (slug: string, captions: [Localized, Localized, Localized]): { cover: string; gallery: Media[] } => ({
  cover: `/media/${slug}/cover.webp`,
  gallery: [
    { type: "video", src: `/media/${slug}/demo.mp4`, poster: `/media/${slug}/poster.webp`, caption: captions[0] },
    { type: "image", src: `/media/${slug}/cover.webp`, caption: captions[1] },
    { type: "image", src: `/media/${slug}/screen-1.webp`, caption: { en: "In progress", vi: "Đang thao tác" } },
    { type: "image", src: `/media/${slug}/screen-2.webp`, caption: captions[2] },
  ],
});

/** For projects without screenshots yet: a generated cover and no gallery. */
const coverOnly = (slug: string): { cover: string; gallery: Media[] } => ({ cover: `/media/${slug}/cover.svg`, gallery: [] });

export const profile = {
  role: { en: "Full-stack Engineer", vi: "Kỹ sư Full-stack" } as Localized,
  tagline: {
    en: "I build high performance, lean software for the web.",
    vi: "Tôi xây dựng phần mềm web tinh gọn, hiệu suất cao.",
  } as Localized,
  about: {
    en: "I design and ship products end to end — from database schema to the last pixel. I care about type-safe code, quick feedback loops, and interfaces that feel effortless.",
    vi: "Tôi thiết kế và phát triển sản phẩm trọn vẹn — từ cấu trúc cơ sở dữ liệu đến từng pixel cuối cùng. Tôi chú trọng mã nguồn an toàn kiểu, vòng phản hồi nhanh và giao diện dễ dùng.",
  } as Localized,
};

export const projects = [
  {
    slug: "monokit",
    title: "Monokit",
    year: "2026",
    summary: {
      en: "A full-stack starter with CMS, shop and admin panel.",
      vi: "Bộ khởi tạo full-stack có CMS, cửa hàng và trang quản trị.",
    } as Localized,
    description: {
      en: "A monorepo starter on TanStack Start with a block-based page editor, products, posts, media library and a themable public site.",
      vi: "Bộ khởi tạo monorepo trên TanStack Start với trình soạn trang theo khối, sản phẩm, bài viết, thư viện media và trang công khai tùy biến giao diện.",
    } as Localized,
    tags: ["TanStack Start", "React", "NestJS", "GraphQL", "Prisma", "Postgres", "Valkey", "Socket.IO", "Tailwind", "shadcn/ui", "Docker"],
    href: "https://github.com/",
    cover: "/media/monokit/site-home.webp",
    gallery: [
      { type: "image", src: "/media/monokit/site-home.webp", caption: { en: "Public site home page, built from blocks", vi: "Trang chủ công khai, dựng từ các khối" } },
      { type: "image", src: "/media/monokit/site-shop.webp", caption: { en: "Storefront with search, sorting and categories", vi: "Cửa hàng với tìm kiếm, sắp xếp và danh mục" } },
      { type: "image", src: "/media/monokit/admin-editor.webp", caption: { en: "Block editor for the home page", vi: "Trình soạn khối cho trang chủ" } },
      { type: "image", src: "/media/monokit/admin-products.webp", caption: { en: "Admin product list with filters and bulk actions", vi: "Danh sách sản phẩm trong trang quản trị, có bộ lọc và thao tác hàng loạt" } },
      ...media("monokit", [
        { en: "Building a page from blocks", vi: "Dựng trang từ các khối" },
        { en: "Block editor with live settings", vi: "Trình soạn khối với cài đặt trực tiếp" },
        { en: "Dark mode", vi: "Chế độ tối" },
      ]).gallery,
    ] as Media[],
  },
  {
    slug: "weather-app",
    title: "Weather app",
    year: "2019–2025",
    summary: {
      en: "Real-time weather and forecasts for every province in Vietnam.",
      vi: "Thời tiết thời gian thực và dự báo cho mọi tỉnh thành Việt Nam.",
    } as Localized,
    description: {
      en: "A weather platform with real-time conditions and location-based forecasts across Vietnam. Google OAuth lets users write blog posts and join community discussions, backed by RESTful ExpressJS APIs for weather data, users and content.",
      vi: "Nền tảng thời tiết cung cấp thông tin thời gian thực và dự báo theo vị trí trên toàn Việt Nam. Đăng nhập Google OAuth cho phép người dùng viết bài và thảo luận cộng đồng, với RESTful API ExpressJS xử lý dữ liệu thời tiết, người dùng và nội dung.",
    } as Localized,
    tags: ["Express", "MongoDB", "React", "Bootstrap"],
    href: "https://github.com/haohuynhtn2005/thoi-tiet",
    ...coverOnly("weather-app"),
  },
  // {
  //   slug: "ttr-pay",
  //   /** Client work: shown with title, text and live link only — no screenshots or stack. */
  //   client: true,
  //   title: "TTR Pay",
  //   year: "2025",
  //   summary: {
  //     en: "A scalable banking platform processing thousands of transactions daily.",
  //     vi: "Nền tảng ngân hàng mở rộng tốt, xử lý hàng nghìn giao dịch mỗi ngày.",
  //   } as Localized,
  //   description: {
  //     en: "Built at TTR IT VN. GitLab CI/CD for testing and deployment, 60% faster dashboards from optimised SQL, Telegram alerts for real-time error detection, and a KYC/KYB onboarding split into simple steps.",
  //     vi: "Phát triển tại TTR IT VN. CI/CD với GitLab cho kiểm thử và triển khai, dashboard nhanh hơn 60% nhờ tối ưu SQL, cảnh báo lỗi thời gian thực qua Telegram và quy trình KYC/KYB được chia thành các bước đơn giản.",
  //   } as Localized,
  //   tags: ["NestJS", "PostgreSQL", "Redis", "Next.js", "Tailwind CSS", "Docker"],
  //   href: "https://app.ttrpay.net/",
  //   cover: "/media/ttr-pay/cover.webp",
  //   gallery: [{ type: "image", src: "/media/ttr-pay/cover.webp", caption: { en: "Merchant sign-in", vi: "Đăng nhập cho merchant" } }] as Media[],
  // },
  // {
  //   slug: "my-aga",
  //   /** Client work: shown with title, text and live link only — no screenshots or stack. */
  //   client: true,
  //   title: "My AGA",
  //   year: "2025",
  //   summary: {
  //     en: "A fast, SEO-friendly corporate platform managing 1000+ products.",
  //     vi: "Nền tảng doanh nghiệp nhanh, chuẩn SEO, quản lý hơn 1000 sản phẩm.",
  //   } as Localized,
  //   description: {
  //     en: "Built at Xtech. Migrated a legacy CodeIgniter 3 CMS to Laravel, cutting page load from 1600ms to under 200ms (8× faster).",
  //     vi: "Phát triển tại Xtech. Chuyển CMS CodeIgniter 3 cũ sang Laravel, giảm thời gian tải trang từ 1600ms xuống dưới 200ms (nhanh gấp 8 lần).",
  //   } as Localized,
  //   tags: ["Laravel", "PHP", "MySQL", "Bootstrap", "jQuery"],
  //   href: "https://myaga.vn/",
  //   cover: "/media/my-aga/cover.webp",
  //   gallery: [
  //     { type: "image", src: "/media/my-aga/cover.webp", caption: { en: "Home page", vi: "Trang chủ" } },
  //     { type: "image", src: "/media/my-aga/products.webp", caption: { en: "Catalog of 495 products with categories and sorting", vi: "Danh mục 495 sản phẩm với phân loại và sắp xếp" } },
  //     { type: "image", src: "/media/my-aga/category.webp", caption: { en: "Category page with prices and wishlist", vi: "Trang danh mục với giá và danh sách yêu thích" } },
  //     { type: "image", src: "/media/my-aga/english.webp", caption: { en: "English version of the site", vi: "Phiên bản tiếng Anh" } },
  //   ] as Media[],
  // },
  // {
  //   slug: "the-mira",
  //   /** Client work: shown with title, text and live link only — no screenshots or stack. */
  //   client: true,
  //   title: "The Mira",
  //   year: "2025",
  //   summary: {
  //     en: "A multilingual hotel booking system.",
  //     vi: "Hệ thống đặt phòng khách sạn đa ngôn ngữ.",
  //   } as Localized,
  //   description: {
  //     en: "Built at Xtech. A multilingual booking service for managing rooms, promotions and hotel content.",
  //     vi: "Phát triển tại Xtech. Dịch vụ đặt phòng đa ngôn ngữ để quản lý phòng, khuyến mãi và nội dung khách sạn.",
  //   } as Localized,
  //   tags: ["Laravel", "PHP", "MySQL", "Bootstrap", "jQuery"],
  //   href: "https://themirahotel.com.vn/",
  //   cover: "/media/the-mira/cover.webp",
  //   gallery: [
  //     { type: "image", src: "/media/the-mira/cover.webp", caption: { en: "Home page", vi: "Trang chủ" } },
  //     { type: "image", src: "/media/the-mira/rooms.webp", caption: { en: "Room types with prices and details", vi: "Các loại phòng với giá và thông tin chi tiết" } },
  //     { type: "image", src: "/media/the-mira/room.webp", caption: { en: "Room detail with video tour and amenities", vi: "Chi tiết phòng với video và tiện nghi" } },
  //     { type: "image", src: "/media/the-mira/services.webp", caption: { en: "Services and facilities", vi: "Dịch vụ và tiện ích" } },
  //     { type: "image", src: "/media/the-mira/offers.webp", caption: { en: "Promotions page", vi: "Trang ưu đãi" } },
  //   ] as Media[],
  // },
  // {
  //   slug: "bk-hub",
  //   title: "BK HUB",
  //   year: "2026",
  //   summary: {
  //     en: "RFID sample warehouse for a livestream studio.",
  //     vi: "Kho mẫu RFID cho studio livestream.",
  //   } as Localized,
  //   description: {
  //     en: "Every brand sample gets a UHF RFID tag and QR code, so the team knows where it is, who has it, and whether each brand got its showing on live. Requests, loans with due dates, a no-account borrower page with e-signature, and an Android handheld app that counts a shelf in one sweep and logs scans through a BullMQ queue.",
  //     vi: "Mỗi mẫu của nhãn hàng có thẻ RFID UHF và mã QR, giúp đội ngũ biết mẫu đang ở đâu, ai đang giữ và nhãn hàng đã được lên live hay chưa. Gồm yêu cầu mẫu, cho mượn có hạn trả, trang người mượn không cần tài khoản với chữ ký điện tử, và ứng dụng Android cho máy quét cầm tay kiểm kê cả kệ trong một lần quét, ghi nhận qua hàng đợi BullMQ.",
  //   } as Localized,
  //   tags: [] as string[], // client project: stack not shown
  //   href: "",
  //   ...coverOnly("bk-hub"), // real screenshots are client data: kept in .work/bk-hub, not published
  // },
  {
    slug: "job-crawler",
    title: "Job Crawler",
    year: "2026",
    summary: {
      en: "Crawls job boards and makes posts searchable, with CV matching.",
      vi: "Thu thập tin tuyển dụng, tìm kiếm thông minh và so khớp CV.",
    } as Localized,
    description: {
      en: "A FastAPI service whose RabbitMQ workers crawl job boards politely — robots.txt, per-host rate limits — and extract schema.org JobPosting data instead of brittle page scraping. Posts are normalized for Vietnam (salaries like “15–25 triệu” or “Thỏa thuận”, cities, skill aliases), stored in PostgreSQL and indexed in OpenSearch with accent-insensitive search (“ky su” finds “kỹ sư”), facets and a “match my CV” ranking from pasted text or a PDF. React front end with TanStack Router and Query, filters kept in the URL.",
      vi: "Dịch vụ FastAPI với các worker RabbitMQ thu thập tin tuyển dụng một cách lịch sự — tuân thủ robots.txt, giới hạn tốc độ theo từng trang — và đọc dữ liệu schema.org JobPosting thay vì bóc tách HTML dễ vỡ. Tin được chuẩn hoá cho Việt Nam (lương như “15–25 triệu”, “Thỏa thuận”, thành phố, tên kỹ năng), lưu trong PostgreSQL và đánh chỉ mục OpenSearch với tìm kiếm không dấu (“ky su” tìm ra “kỹ sư”), bộ lọc và so khớp CV từ văn bản hoặc PDF. Giao diện React với TanStack Router và Query, bộ lọc lưu trên URL.",
    } as Localized,
    tags: ["Python", "FastAPI", "RabbitMQ", "OpenSearch", "PostgreSQL", "React", "TanStack", "Tailwind CSS", "Docker"],
    href: "https://github.com/haohuynhwork/job-crawler",
    cover: "/media/job-crawler/cover.webp",
    gallery: [
      { type: "image", src: "/media/job-crawler/search.webp", caption: { en: "Accent-insensitive search: “ky su” finds “kỹ sư”", vi: "Tìm kiếm không dấu: “ky su” tìm ra “kỹ sư”" } },
      { type: "image", src: "/media/job-crawler/filters.webp", caption: { en: "Skill, city and salary filters with live counts", vi: "Lọc theo kỹ năng, thành phố và mức lương" } },
      { type: "image", src: "/media/job-crawler/match.webp", caption: { en: "Match my CV: ranked jobs, matched and missing skills", vi: "So khớp CV: xếp hạng việc làm, kỹ năng có và còn thiếu" } },
      { type: "image", src: "/media/job-crawler/sources.webp", caption: { en: "Crawl runs with live progress", vi: "Theo dõi tiến trình thu thập trực tiếp" } },
    ] satisfies Media[],
  },
  {
    slug: "bank-lab",
    title: "Core Banking",
    year: "2026",
    summary: {
      en: "A core banking API on a double-entry ledger, with a web app and back office.",
      vi: "API ngân hàng lõi trên sổ cái kép, kèm ứng dụng web và trang back office.",
    } as Localized,
    description: {
      en: "Accounts, transfers, holds, daily limits, interest and reversals on a double-entry ledger where money is stored as integer minor units. The database enforces balanced, append-only entries; transfers are idempotent and lock accounts in a fixed order to avoid deadlocks. Admin actions use maker-checker approval and land in an audit log. Partners get test and live API keys, a sandbox on a separate database, signed webhooks with retries, and a generated TypeScript SDK.",
      vi: "Tài khoản, chuyển tiền, tạm giữ, hạn mức ngày, lãi suất và đảo giao dịch trên sổ cái kép, tiền lưu dưới dạng số nguyên. Cơ sở dữ liệu đảm bảo bút toán luôn cân và chỉ được ghi thêm; chuyển tiền có idempotency và khóa tài khoản theo thứ tự cố định để tránh deadlock. Thao tác quản trị cần người thứ hai duyệt (maker-checker) và được ghi vào nhật ký kiểm toán. Đối tác có API key test/live, môi trường sandbox trên cơ sở dữ liệu riêng, webhook có chữ ký và tự thử lại, cùng SDK TypeScript sinh tự động.",
    } as Localized,
    tags: ["Java", "Spring Boot", "PostgreSQL", "React", "TanStack", "Tailwind CSS", "Docker"],
    href: "",
    cover: "/media/bank-lab/account.webp",
    gallery: [
      { type: "image", src: "/media/bank-lab/account.webp", caption: { en: "Account with a pending hold and transaction history", vi: "Tài khoản với khoản tạm giữ và lịch sử giao dịch" } },
      { type: "image", src: "/media/bank-lab/accounts.webp", caption: { en: "Checking and savings accounts, send money or authorize only", vi: "Tài khoản thanh toán và tiết kiệm, chuyển tiền hoặc chỉ tạm giữ" } },
      { type: "image", src: "/media/bank-lab/back-office.webp", caption: { en: "Back office: maker-checker adjustments, freezes, reversals", vi: "Back office: điều chỉnh cần duyệt, phong tỏa, đảo giao dịch" } },
      { type: "image", src: "/media/bank-lab/api-docs.webp", caption: { en: "API docs with guides and curl examples", vi: "Tài liệu API với hướng dẫn và ví dụ curl" } },
    ] as Media[],
  },
  {
    slug: "livestream-platform",
    title: "Livestream Platform",
    year: "2026",
    summary: {
      en: "Livestreams, chat, video calls and on-demand replays in one real-time app.",
      vi: "Livestream, nhắn tin, gọi video và xem lại theo yêu cầu trong một ứng dụng thời gian thực.",
    } as Localized,
    description: {
      en: "A React SPA with a Go backend built on domain-driven design. Live streams with guest stage invites, DMs, group and stream chat, 1:1 and group calls over LiveKit WebRTC, recordings stored in SeaweedFS, web push, and a WebSocket gateway fanned out through Valkey pub/sub for typing and presence. Recordings become on-demand videos through a pipeline: RabbitMQ transcode jobs with retries and a dead-letter queue, FFmpeg encoding to an adaptive HLS ladder, Kafka video events, and OpenSearch for searching the library.",
      vi: "SPA React với backend Go thiết kế theo DDD. Livestream có mời khách lên sân khấu, nhắn tin riêng, nhóm và chat trong buổi live, gọi 1:1 và nhóm qua LiveKit WebRTC, lưu bản ghi trên SeaweedFS, thông báo đẩy và cổng WebSocket phân phối qua Valkey pub/sub cho trạng thái đang gõ và trực tuyến. Bản ghi được chuyển thành video theo yêu cầu qua một pipeline: tác vụ chuyển mã trên RabbitMQ có thử lại và hàng đợi lỗi, FFmpeg mã hóa thành HLS nhiều độ phân giải, sự kiện video qua Kafka và OpenSearch để tìm kiếm thư viện video.",
    } as Localized,
    tags: ["Go", "Gin", "React", "TanStack", "PostgreSQL", "Valkey", "Kafka", "RabbitMQ", "OpenSearch", "LiveKit", "WebRTC", "FFmpeg", "Docker"],
    href: "https://github.com/haohuynhwork/livestream-lab",
    cover: "/media/livestream-platform/live.webp",
    gallery: [
      { type: "image", src: "/media/livestream-platform/live.webp", caption: { en: "Going live with stream chat", vi: "Phát trực tiếp kèm khung chat" } },
      { type: "image", src: "/media/livestream-platform/group-chat.webp", caption: { en: "Group chat in real time", vi: "Chat nhóm theo thời gian thực" } },
      { type: "image", src: "/media/livestream-platform/direct-message.webp", caption: { en: "Direct messages with voice and video call buttons", vi: "Tin nhắn riêng với nút gọi thoại và video" } },
    ] as Media[],
  },
  {
    slug: "glass-color-picker",
    title: "Glass Color Picker",
    year: "2026",
    summary: {
      en: "A screen colour picker for KDE Wayland with a glassy magnifier lens.",
      vi: "Công cụ lấy màu màn hình cho KDE Wayland với kính lúp hiệu ứng kính.",
    } as Localized,
    description: {
      en: "A native C++/Qt 6 picker with a zooming glass lens that follows the cursor, pixel-precise arrow-key movement, and 12 output formats from HEX to HSL, CMYK and LaTeX. Ships with a Plasma panel widget, a one-line installer, and release builds for the KDE Store and AUR.",
      vi: "Công cụ lấy màu viết bằng C++/Qt 6 với kính lúp phóng to theo con trỏ, di chuyển chính xác từng pixel bằng phím mũi tên và 12 định dạng xuất từ HEX đến HSL, CMYK và LaTeX. Kèm widget cho thanh Plasma, trình cài đặt một dòng lệnh và bản phát hành cho KDE Store và AUR.",
    } as Localized,
    tags: ["C++", "Qt", "CMake", "KDE Plasma", "Wayland", "Linux"],
    href: "https://github.com/haohuynhwork/glass-color-picker",
    cover: "/media/glass-color-picker/cover.webp",
    gallery: [
      { type: "video", src: "/media/glass-color-picker/demo.mp4", poster: "/media/glass-color-picker/poster.webp", caption: { en: "Pick a colour: the lens follows the cursor, F switches format, click copies", vi: "Lấy màu: kính lúp theo con trỏ, phím F đổi định dạng, nhấp để sao chép" } },
      { type: "image", src: "/media/glass-color-picker/cover.webp", caption: { en: "Zoomed pixels with the exact centre pixel and its value", vi: "Phóng to từng pixel, đánh dấu pixel trung tâm và giá trị màu" } },
      { type: "image", src: "/media/glass-color-picker/screen-3.webp", caption: { en: "Plasma widget with the colour history, dark theme", vi: "Widget Plasma với lịch sử màu, giao diện tối" } },
    ] satisfies Media[],
  },
  {
    slug: "fcitx5-unikey-direct",
    title: "Unikey Direct",
    year: "2026",
    summary: {
      en: "Vietnamese typing on Linux without the underlined preedit, even in browsers, editors and terminals.",
      vi: "Gõ tiếng Việt trên Linux không còn gạch chân preedit, kể cả trong trình duyệt, trình soạn thảo và terminal.",
    } as Localized,
    description: {
      en: "A fork of the Unikey engine for Fcitx 5 that types Vietnamese straight into the app, like ibus-bamboo, instead of holding each word as underlined preedit.",
      vi: "Bản fork của bộ gõ Unikey cho Fcitx 5, gõ tiếng Việt thẳng vào ứng dụng như ibus-bamboo thay vì giữ từng từ ở dạng preedit gạch chân.",
    } as Localized,
    highlights: [
      { title: { en: "Types straight in", vi: "Gõ thẳng vào ứng dụng" }, text: { en: "No underlined preedit, so autocomplete keeps working in VS Code and accents stay in terminals.", vi: "Không còn preedit gạch chân, nên gợi ý trong VS Code vẫn hoạt động và dấu không mất trong terminal." } },
      { title: { en: "Five ways to fix a word", vi: "Năm cách sửa từ" }, text: { en: "Fixes words through surrounding text, forwarded BackSpace or Shift+Left, backspace commits for terminals, or XTest.", vi: "Sửa từ qua surrounding text, gửi BackSpace hoặc Shift+Left, ký tự xoá cho terminal, hoặc XTest." } },
      { title: { en: "Per-app modes", vi: "Chế độ riêng cho từng ứng dụng" }, text: { en: "Each app remembers its own mode, picked from a popup with Ctrl+~.", vi: "Mỗi ứng dụng nhớ chế độ riêng, chọn từ popup bằng Ctrl+~." } },
      { title: { en: "Fix a word after moving back", vi: "Sửa từ sau khi quay lại" }, text: { en: "Arrow keys, a click or BackSpace back into a word still let you change its tone, using the text the app reports.", vi: "Quay lại một từ bằng phím mũi tên, nhấp chuột hoặc BackSpace vẫn đổi được dấu, dựa trên văn bản ứng dụng báo về." } },
      { title: { en: "Never edits the wrong place", vi: "Không bao giờ sửa nhầm chỗ" }, text: { en: "It only trusts that text once the app has reported its latest change, so stale reports like the Chrome address bar's are ignored.", vi: "Chỉ dùng văn bản đó khi ứng dụng đã báo thay đổi mới nhất, nên bỏ qua báo cáo cũ như của thanh địa chỉ Chrome." } },
      { title: { en: "Installs alongside Unikey", vi: "Cài song song với Unikey" }, text: { en: "Its own add-on id, config, icons and translations, so it never conflicts with the stock package.", vi: "Định danh, cấu hình, biểu tượng và bản dịch riêng, không xung đột với gói gốc." } },
      { title: { en: "Upstream fix prepared", vi: "Bản sửa cho upstream" }, text: { en: "The stale-text guard is ready as a tested patch for fcitx5-unikey, using only standard Fcitx events.", vi: "Phần chống văn bản cũ đã sẵn sàng thành bản vá có kiểm thử cho fcitx5-unikey, chỉ dùng sự kiện chuẩn của Fcitx." } },
    ] satisfies { title: Localized; text: Localized }[],
    tags: ["C++", "Qt", "CMake", "Wayland", "Linux"],
    href: "https://github.com/haohuynhwork/fcitx5-unikey-direct",
    cover: "/media/fcitx5-unikey-direct/cover.webp",
    gallery: [
      { type: "video", src: "/media/fcitx5-unikey-direct/restore/demo.mp4", poster: "/media/fcitx5-unikey-direct/restore/poster.webp", caption: { en: "Type “ban hoc ban hoc” fast, then go back with clicks and arrow keys to add the tones: bàn học (desk), bạn học (classmate)", vi: "Gõ nhanh “ban hoc ban hoc”, rồi quay lại bằng chuột và phím mũi tên để thêm dấu: bàn học, bạn học" } },
      { type: "video", src: "/media/fcitx5-unikey-direct/demo.mp4", poster: "/media/fcitx5-unikey-direct/poster.webp", caption: { en: "Typing “Tiếng Việt gõ thẳng”: Unikey underlines the word, Unikey Direct types it straight in", vi: "Gõ “Tiếng Việt gõ thẳng”: Unikey gạch chân từ đang gõ, Unikey Direct gõ thẳng vào ứng dụng" } },
      { type: "video", src: "/media/fcitx5-unikey-direct/vscode-before.mp4", poster: "/media/fcitx5-unikey-direct/vscode-before-poster.webp", caption: { en: "VS Code with stock Unikey: the word stays underlined as preedit, so suggestions don't appear", vi: "VS Code với Unikey gốc: từ còn gạch chân dạng preedit nên không hiện gợi ý" } },
      { type: "video", src: "/media/fcitx5-unikey-direct/vscode-after.mp4", poster: "/media/fcitx5-unikey-direct/vscode-after-poster.webp", caption: { en: "VS Code with Unikey Direct: text goes straight in and suggestions work", vi: "VS Code với Unikey Direct: chữ vào thẳng và gợi ý hoạt động" } },
      { type: "video", src: "/media/fcitx5-unikey-direct/terminal-before.mp4", poster: "/media/fcitx5-unikey-direct/terminal-before-poster.webp", caption: { en: "Terminal with stock Unikey: “á” falls back to “a”", vi: "Terminal với Unikey gốc: “á” bị trả về “a”" } },
      { type: "video", src: "/media/fcitx5-unikey-direct/terminal-after.mp4", poster: "/media/fcitx5-unikey-direct/terminal-after-poster.webp", caption: { en: "Terminal with Unikey Direct: “á” stays", vi: "Terminal với Unikey Direct: “á” được giữ nguyên" } },
      { type: "image", src: "/media/fcitx5-unikey-direct/cover.webp", caption: { en: "Per-app input mode, picked with Ctrl+~", vi: "Chế độ gõ riêng cho từng ứng dụng, chọn bằng Ctrl+~" } },
      { type: "image", src: "/media/fcitx5-unikey-direct/restore/screen-3.webp", caption: { en: "Same letters, two meanings: bàn học and bạn học, dark theme", vi: "Cùng chữ cái, hai nghĩa: bàn học và bạn học, giao diện tối" } },
      { type: "image", src: "/media/fcitx5-unikey-direct/screen-3.webp", caption: { en: "Dark theme", vi: "Giao diện tối" } },
    ] satisfies Media[],
  },
  {
    slug: "subnet",
    title: "Subnet",
    year: "2026",
    summary: {
      en: "An IPv4 subnet calculator in Rust, running in the browser via WebAssembly.",
      vi: "Công cụ chia mạng con IPv4 viết bằng Rust, chạy trên trình duyệt qua WebAssembly.",
    } as Localized,
    description: {
      en: "A Rust library, CLI and WebAssembly module for subnetting: network details, fixed-length splits by subnet or host count, VLSM allocation, route summarization and overlap checks. The bit math is hand-written and unit-tested, and the same core powers the live calculator on this site.",
      vi: "Thư viện Rust, công cụ dòng lệnh và module WebAssembly để chia mạng: thông tin mạng, chia đều theo số mạng hoặc số host, cấp phát VLSM, gộp tuyến và kiểm tra chồng lấn. Phép tính bit được tự viết và kiểm thử, và cùng lõi đó chạy công cụ trực tiếp trên trang này.",
    } as Localized,
    tags: ["Rust", "WebAssembly", "React", "TypeScript"],
    href: "https://github.com/",
    demo: "/subnet",
    ...coverOnly("subnet"),
  },
];

export const experience = [
  { company: "TTR IT VN", role: { en: "Software Engineer", vi: "Kỹ sư phần mềm" } as Localized, from: "2025", to: null },
  { company: "Xtech", role: { en: "Software Engineer Intern", vi: "Thực tập sinh Kỹ sư phần mềm" } as Localized, from: "2025", to: "2025" },
];

// Logos for these names are mapped in src/components/tech-badge.tsx.
export const skillGroups: { title: Localized; items: string[] }[] = [
  {
    title: { en: "Frontend & mobile", vi: "Frontend & di động" },
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "TanStack", "jQuery", "Tailwind CSS", "Bootstrap", "shadcn/ui", "Dart", "Flutter"],
  },
  {
    title: { en: "Backend", vi: "Backend" },
    items: ["Node.js", "Bun", "Elysia", "NestJS", "Python", "FastAPI", "Java", "Spring Boot", "Go", "Gin", "PHP", "Laravel", "WordPress", "GraphQL", "Socket.IO", "RabbitMQ", "Kafka", "C++", "Rust"],
  },
  {
    title: { en: "Data & search", vi: "Dữ liệu & tìm kiếm" },
    items: ["PostgreSQL", "MySQL", "MariaDB", "MongoDB", "Redis", "Valkey", "Elasticsearch", "OpenSearch"],
  },
  {
    title: { en: "Cloud & DevOps", vi: "Cloud & DevOps" },
    items: ["Docker", "Kubernetes", "Terraform", "OpenTofu", "Nginx", "Apache", "AWS", "Cloudflare", "Linux", "Bash", "Git"],
  },
  {
    title: { en: "Tools & AI", vi: "Công cụ & AI" },
    items: ["Postman", "Figma", "Claude Code", "Codex", "ChatGPT"],
  },
];

/** Newest first, by the last year in `year` (e.g. "2019–2025" → 2025). */
const endYear = (y: string) => Number(y.match(/\d{4}(?!.*\d{4})/)?.[0] ?? 0);
export const latestProjects = (n: number) => [...projects].sort((a, b) => endYear(b.year) - endYear(a.year)).slice(0, n);
