import { SectionContainer } from "@/components/layout/SectionContainer";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-charcoal">
      <SectionContainer className="py-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-muted-foreground">
            © 2026 L’Étoile. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-6">
            <a
              href="#top"
              className="nav-link-underline text-sm font-normal uppercase tracking-[0.18em] text-cream hover:text-gold focus-visible:text-gold"
            >
              Home
            </a>
            <a
              href="#reservations"
              className="nav-link-underline text-sm font-normal uppercase tracking-[0.18em] text-cream hover:text-gold focus-visible:text-gold"
            >
              Reservations
            </a>
            <a
              href="#menu"
              className="nav-link-underline text-sm font-normal uppercase tracking-[0.18em] text-cream hover:text-gold focus-visible:text-gold"
            >
              Menu
            </a>
          </div>
        </div>
      </SectionContainer>
    </footer>
  );
}
