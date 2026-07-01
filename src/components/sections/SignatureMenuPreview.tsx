import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";
import { useQuery } from "@animaapp/playground-react-sdk";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { useInView } from "@/hooks/use-in-view";
import { formatPrice } from "@/lib/utils";
import type { MenuItem } from "@/types/entities";

const fallbackImages = [
  "https://c.animaapp.com/mqj8sfvyTgjT5x/img/ai_3.png",
  "https://c.animaapp.com/mqj8sfvyTgjT5x/img/ai_4.png",
  "https://c.animaapp.com/mqj8sfvyTgjT5x/img/ai_5.png",
  "https://c.animaapp.com/mqj8sfvyTgjT5x/img/ai_6.png",
];

export function SignatureMenuPreview() {
  const shouldReduceMotion = useReducedMotion();
  const sectionView = useInView<HTMLDivElement>();
  const { data, isPending, error } = useQuery("MenuItem", {
    where: { isFeatured: true },
    orderBy: { category: "asc", price: "asc" },
    limit: 12,
  });

  const categories = useMemo(() => {
    const items = (data || []) as MenuItem[];
    const grouped = items.reduce<Record<string, MenuItem[]>>((acc, item) => {
      const category = item.category || "Seasonal";
      if (!acc[category]) acc[category] = [];
      acc[category].push(item);
      return acc;
    }, {});
    return Object.entries(grouped);
  }, [data]);

  const firstCategory = categories[0]?.[0] || "Seasonal";

  return (
    <SectionContainer
      id="menu"
      className="bg-panel"
      innerClassName="space-y-10"
    >
      <div ref={sectionView.ref} className="max-w-3xl">
        <p className="meta-label">Signature Menu</p>
        <div className="gold-divider my-6" />
        <h2 className="text-4xl leading-tight text-cream md:text-5xl">
          A focused preview of the dining room's signature dishes.
        </h2>
        <p className="mt-6 text-base leading-8 text-muted-foreground md:text-lg">
          Discover elegant starters, composed mains, and a seasonal tasting
          progression designed for a measured, memorable evening.
        </p>
      </div>

      {isPending ? (
        <div className="grid gap-6 md:grid-cols-2">
          {[0, 1].map((item) => (
            <Card key={item} className="border-border bg-card p-6">
              <div className="space-y-4">
                <div className="h-64 w-full animate-pulse bg-muted" />
                <div className="h-6 w-1/2 animate-pulse bg-muted" />
                <div className="h-4 w-full animate-pulse bg-muted" />
                <div className="h-4 w-2/3 animate-pulse bg-muted" />
              </div>
            </Card>
          ))}
        </div>
      ) : error ? (
        <div className="border border-border p-6">
          <p className="text-base text-cream">
            Unable to load the menu preview at the moment. Please call +27 (21)
            555-0148 for tonight's tasting menu.
          </p>
        </div>
      ) : categories.length === 0 ? (
        <div className="border border-border p-6">
          <p className="text-base text-cream">
            Our featured courses are being refreshed for the season.
            Reservations remain open.
          </p>
        </div>
      ) : (
        <Tabs defaultValue={firstCategory} className="w-full">
          <TabsList className="flex h-auto w-full flex-wrap justify-start gap-3 rounded-none border-b border-border bg-transparent p-0">
            {categories.map(([category]) => (
              <TabsTrigger
                key={category}
                value={category}
                className="cursor-pointer rounded-none border-b border-transparent px-1 py-4 text-sm font-normal uppercase tracking-[0.22em] text-muted-foreground transition-colors duration-300 ease-in-out hover:text-gold data-[state=active]:border-gold data-[state=active]:text-cream"
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map(([category, items]) => (
            <TabsContent key={category} value={category} className="mt-8">
              <div className="grid gap-6 lg:grid-cols-2">
                {items.slice(0, 4).map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
                    animate={sectionView.isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                      duration: shouldReduceMotion ? 0.01 : 0.6,
                      ease: "easeInOut",
                      delay: shouldReduceMotion ? 0 : index * 0.08,
                    }}
                  >
                    <Card className="h-full overflow-hidden rounded-none border border-border bg-card">
                      <div className="grid h-full gap-0 md:grid-cols-[220px_1fr]">
                        <div className="aspect-[4/5] overflow-hidden md:aspect-auto">
                          <img
                            src={
                              item.imageUrl ||
                              fallbackImages[index % fallbackImages.length]
                            }
                            alt={item.name}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex h-full flex-col p-6">
                          <div className="flex items-start justify-between gap-4">
                            <h3 className="font-serif text-2xl text-cream">
                              {item.name}
                            </h3>
                            <p className="text-base font-normal text-gold">
                              {formatPrice(item.price)}
                            </p>
                          </div>
                          <Separator className="my-5 bg-gold-soft" />
                          <p className="text-sm leading-7 text-muted-foreground">
                            {item.description}
                          </p>
                          <div className="mt-6">
                            <button
                              type="button"
                              className="nav-link-underline cursor-pointer text-sm font-normal uppercase tracking-[0.18em] text-cream hover:text-gold focus-visible:text-gold"
                            >
                              View Course Details
                            </button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      )}
    </SectionContainer>
  );
}
