import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const InstagramFeed = () => {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section id="instagram-feed" className="py-24 md:py-32 bg-background/50" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <div className={isVisible ? "reveal-up" : "opacity-0"}>
          <p className="text-xs font-sans uppercase tracking-[0.2em] text-cafe-warm-gray mb-4">
            Follow Us
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-light text-foreground leading-[1.15] mb-14">
            On Instagram @nestacafe
          </h2>
        </div>
        
        <div className={isVisible ? "reveal-up" : "opacity-0"} style={{ animationDelay: "200ms" }}>
          <div className="elfsight-app-d94f9d85-783a-47b0-8b6b-eeadf0e5a265" data-elfsight-app-lazy></div>
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;
