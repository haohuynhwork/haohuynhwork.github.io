import { createFileRoute } from "@tanstack/react-router";
import { me } from "@/config/me";
import { profile } from "@/lib/data";
import { seo } from "@/lib/seo";
import { Hero } from "./-lib/sections/hero";
import { SelectedWork } from "./-lib/sections/selected-work";
import { Principles } from "./-lib/sections/principles";
import { About } from "./-lib/sections/about";
// import { Experience } from "./-lib/sections/experience";
// import { Skills } from "./-lib/sections/skills";
import { Philosophy } from "./-lib/sections/philosophy";
import { Contact } from "./-lib/sections/contact";
import { SeoSummary } from "./-lib/sections/seo-summary";
import { structuredData } from "./-lib/structured-data";

export const Route = createFileRoute("/{-$lang}/(home)/")({
  head: ({ params }) => {
    const lang = params.lang === "vi" ? "vi" : "en";
    return {
      ...seo({
        // Name variants + roles people search for. Title ~60 chars shows in full on Google;
        // descriptions ~155.
        title: `${me.titleName[lang]} - ${profile.role[lang]}`,
        description:
          lang === "vi"
            ? `${me.fullName}, kỹ sư phần mềm và lập trình viên full-stack, backend tại ${me.city.vi}. Xây dựng hệ thống hiệu suất cao, ổn định, dễ mở rộng.`
            : `${me.titleName.en}, software engineer and full-stack, backend developer in ${me.city.en}. I build high performance, reliable systems that scale.`,
        path: "/",
        lang,
      }),
      scripts: structuredData(lang),
    };
  },
  component: Home,
});

function Home() {
  return (
    <div className="mx-auto max-w-7xl px-4">
      <Hero />
      <SelectedWork />
      <About />
      <Philosophy />
      {/* <Experience /> */}
      <Principles />
      {/* <Skills /> */}
      <SeoSummary />
      <Contact />
    </div>
  );
}
