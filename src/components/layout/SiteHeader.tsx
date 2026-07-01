import { List } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Reservations", href: "#reservations" },
];

type SiteHeaderProps = {
  activeSection: string;
};

export function SiteHeader({ activeSection }: SiteHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setOpen(false);
    }
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300 ease-in-out",
        isScrolled
          ? "bg-charcoal/95 border-b border-border backdrop-blur-sm"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex min-h-16 max-w-editorial items-center justify-between px-8 py-3 md:px-10 lg:px-12">
        <button
          onClick={() => handleNavClick("#top")}
          className="font-serif text-2xl font-medium tracking-[0.04em] text-cream transition-colors duration-300 ease-in-out hover:text-gold focus-visible:text-gold"
        >
          L’Étoile
        </button>

        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList className="gap-2">
            {navItems.map((item) => (
              <NavigationMenuItem key={item.href}>
                <button
                  type="button"
                  data-active={activeSection === item.href.replace("#", "")}
                  onClick={() => handleNavClick(item.href)}
                  className="nav-link-underline cursor-pointer px-4 py-3 text-sm font-normal uppercase tracking-[0.24em] text-cream hover:text-gold focus-visible:text-gold"
                >
                  {item.label}
                </button>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="hidden md:block">
          <Button
            type="button"
            onClick={() => handleNavClick("#reservations")}
            className="button-gold rounded-none px-5 py-3 text-sm font-normal uppercase tracking-[0.18em]"
          >
            Book a Table
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button
              type="button"
              className="button-outline-gold rounded-none px-4 py-3 text-sm font-normal"
              aria-label="Open navigation menu"
            >
              <List size={32} weight="regular" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[88vw] border-l border-border bg-charcoal px-6 py-8 sm:w-[420px]"
          >
            <div className="flex h-full flex-col justify-between gap-8 bg-charcoal">
              <div className="space-y-8">
                <p className="font-serif text-2xl text-cream">L’Étoile</p>
                <NavigationMenu orientation="vertical" className="w-full">
                  <NavigationMenuList className="flex w-full flex-col items-start gap-2">
                    {navItems.map((item) => (
                      <NavigationMenuItem key={item.href} className="w-full">
                        <button
                          type="button"
                          onClick={() => handleNavClick(item.href)}
                          className="w-full cursor-pointer border-b border-gold-soft px-2 py-4 text-left text-base font-normal uppercase tracking-[0.18em] text-cream transition-colors duration-300 ease-in-out hover:text-gold focus-visible:text-gold"
                        >
                          {item.label}
                        </button>
                      </NavigationMenuItem>
                    ))}
                  </NavigationMenuList>
                </NavigationMenu>
              </div>

              <Button
                type="button"
                onClick={() => handleNavClick("#reservations")}
                className="button-gold rounded-none px-5 py-3 text-sm font-normal uppercase tracking-[0.18em]"
              >
                Book a Table
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
