import Biography, { profile } from "@/content/biography.mdx";
import { academicService } from "@/content/academic-service.mdx";
import { education } from "@/content/education.mdx";
import { publications } from "@/content/publications.mdx";
import { settings } from "@/content/settings";
import { teaching } from "@/content/teaching.mdx";
import { AsciiSharks } from "@/components/AsciiSharks";
import { CvSection } from "@/components/CvSection";
import { EducationSection } from "@/components/EducationSection";
import { Hero } from "@/components/Hero";
import { PublicationsSection } from "@/components/PublicationsSection";
import { RandomHeroPanel } from "@/components/RandomHeroPanel";
import { SharksToggle } from "@/components/SharksToggle";
import { SkylineFooter } from "@/components/SkylineFooter";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="site-page">
      {settings.showSharks && <AsciiSharks />}
      <div className="site-canvas">
        <ThemeToggle />
        {settings.showSharks && <SharksToggle />}
        <Hero profile={profile}>
          <Biography />
        </Hero>
        <div className="content-sections">
          <PublicationsSection publications={publications} />
          <EducationSection education={education} />
          <CvSection id="academic-service" title="Academic Service" items={academicService} />
          <CvSection id="teaching" title="Teaching" items={teaching} />
        </div>
        {settings.showMisc && <RandomHeroPanel className="hero-panel-bottom" />}
        {settings.showQuote && (
          <blockquote className="playground-quote">
            <span>“Do not go gentle into that good night,</span>
            <span>Old age should burn and rave at close of day;</span>
            <span>Rage, rage against the dying of the light.”</span>
            <cite>Dylan Thomas</cite>
          </blockquote>
        )}
        <SkylineFooter />
      </div>
    </main>
  );
}
