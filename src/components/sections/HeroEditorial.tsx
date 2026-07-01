import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { SectionContainer } from "@/components/layout/SectionContainer";

type HeroEditorialProps = {
  onBook: () => void;
};

export function HeroEditorial({ onBook }: HeroEditorialProps) {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
    visible: (delay: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.01 : 0.7,
        ease: "easeInOut",
        delay,
      },
    }),
  };

  return (
    <SectionContainer
      id="top"
      className="relative min-h-screen pt-28 md:pt-32 lg:pt-36"
      innerClassName="grid items-center gap-10 lg:grid-cols-[1.05fr_1.2fr]"
    >
      <div className="relative z-10 order-2 max-w-2xl lg:order-1">
        <motion.p
          initial="hidden"
          animate="visible"
          custom={0}
          variants={fadeUp}
          className="meta-label mb-6"
        >
          Sea Point, Cape Town
        </motion.p>
        <motion.h1
          initial="hidden"
          animate="visible"
          custom={0.1}
          variants={fadeUp}
          className="max-w-xl text-5xl leading-tight text-cream sm:text-6xl lg:text-7xl"
        >
          There&#39;s a quiet here that took years to get right.
        </motion.h1>
        <motion.p
          initial="hidden"
          animate="visible"
          custom={0.2}
          variants={fadeUp}
          className="mt-6 max-w-xl text-base font-normal leading-7 text-muted-foreground sm:text-lg"
        >
          Seven courses. No rush. A room in Sea Point where the kitchen still does
          things by hand. We&#39;ve been at this since 2011 — long enough to
          know which suppliers to trust and short enough to still care about
          every plate.
        </motion.p>
        <motion.div
          initial="hidden"
          animate="visible"
          custom={0.3}
          variants={fadeUp}
          className="mt-10"
        >
          <Button
            onClick={onBook}
            className="button-outline-gold rounded-none px-5 py-3 text-sm font-normal uppercase tracking-[0.18em]"
          >
            Book a Table
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0.01 : 0.8,
          ease: "easeInOut",
          delay: shouldReduceMotion ? 0 : 0.15,
        }}
        className="relative order-1 overflow-hidden border border-border lg:order-2"
      >
        <div className="relative aspect-[4/5] w-full md:aspect-[16/10] lg:aspect-[4/3]">
          <motion.video
            src="https://c.animaapp.com/mqj8sfvyTgjT5x/img/ai_1.mp4"
            poster="https://c.animaapp.com/mqj8sfvyTgjT5x/img/ai_1-poster.png"
            className="h-full w-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: shouldReduceMotion ? 0.01 : 1.2,
              ease: "easeOut",
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/0 via-black/20 to-black/90" />
          <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
            <p className="meta-label text-cream">
              Roasted beet, goat curd, bronze fennel — spring tasting menu
            </p>
          </div>
        </div>
      </motion.div>
    </SectionContainer>
  );
}
