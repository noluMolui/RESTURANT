import { useEffect, useMemo, useState } from "react";
import { SeoMeta } from "@/components/seo/SeoMeta";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { HeroEditorial } from "@/components/sections/HeroEditorial";
import { SectionStoryAsymmetric } from "@/components/sections/SectionStoryAsymmetric";
import { SignatureMenuPreview } from "@/components/sections/SignatureMenuPreview";
import { ReservationSection } from "@/components/sections/ReservationSection";
import { SiteFooter } from "@/components/layout/SiteFooter";

function App() {
  const sectionIds = useMemo(
    () => ["top", "menu", "about", "reservations"],
    [],
  );
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.2, 0.4, 0.6] },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [sectionIds]);

  const scrollToReservations = () => {
    document
      .getElementById("reservations")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SeoMeta />
      <SiteHeader activeSection={activeSection} />
      <main>
        <HeroEditorial onBook={scrollToReservations} />
        <SectionStoryAsymmetric />
        <SignatureMenuPreview />
        <ReservationSection />
      </main>
      <SiteFooter />
    </div>
  );
}

export default App;
