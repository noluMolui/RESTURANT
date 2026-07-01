import { motion, useReducedMotion } from "framer-motion";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { useInView } from "@/hooks/use-in-view";

export function SectionStoryAsymmetric() {
  const shouldReduceMotion = useReducedMotion();
  const textView = useInView<HTMLDivElement>();
  const imageView = useInView<HTMLDivElement>();

  return (
    <SectionContainer
      id="about"
      className="bg-charcoal"
      innerClassName="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20"
    >
      <motion.div
        ref={textView.ref}
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
        animate={textView.isInView ? { opacity: 1, y: 0 } : {}}
        transition={{
          duration: shouldReduceMotion ? 0.01 : 0.7,
          ease: "easeInOut",
        }}
        className="max-w-2xl"
      >
        <p className="meta-label">The Concept</p>
        <div className="gold-divider my-6" />
        <h2 className="text-4xl leading-tight text-cream md:text-5xl">
          A quiet dining room built around precision, warmth, and the season.
        </h2>
        <p className="mt-8 text-base leading-8 text-muted-foreground md:text-lg">
          Each course at L’Étoile is composed to feel deliberate rather than
          excessive. The kitchen moves through the year in small adjustments,
          drawing out texture, acidity, and depth with calm confidence.
        </p>
        <p className="mt-6 text-base leading-8 text-muted-foreground md:text-lg">
          Chef Camille Laurent works closely with coastal fisheries, Hudson
          Valley growers, and heritage producers to shape a tasting menu that
          feels contemporary, rooted, and unmistakably personal.
        </p>
        <blockquote className="mt-10 border-l border-gold pl-6">
          <p className="font-serif text-2xl leading-9 text-cream">
            "Luxury is not volume. It is restraint, timing, and the memory of a
            perfect plate."
          </p>
          <footer className="mt-4 text-sm uppercase tracking-[0.2em] text-gold">
            Chef Camille Laurent
          </footer>
        </blockquote>
      </motion.div>

      <motion.div
        ref={imageView.ref}
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
        animate={imageView.isInView ? { opacity: 1, y: 0 } : {}}
        transition={{
          duration: shouldReduceMotion ? 0.01 : 0.7,
          ease: "easeInOut",
          delay: shouldReduceMotion ? 0 : 0.12,
        }}
        className="lg:translate-y-12"
      >
        <div className="overflow-hidden border border-border">
          <img
            src="https://c.animaapp.com/mqj8sfvyTgjT5x/img/ai_2.png"
            alt="Chef portrait in restaurant interior"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
      </motion.div>
    </SectionContainer>
  );
}
