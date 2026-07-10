const Hero = () => {
  return (
    <section
      id="top"
      className="border-b border-ink/10 dark:border-paper-dark/15 px-5 sm:px-12 pt-16 sm:pt-28 pb-12 sm:pb-20"
    >
      <p className="font-mono text-[13px] tracking-[.14em] text-ink-soft dark:text-soft-dark mb-7">
        FRONTEND ENGINEER — NATAL, BRAZIL <span className="animate-blink">▮</span>
      </p>
      <h1 className="text-[clamp(44px,12vw,168px)] leading-[.92] font-bold tracking-[-.03em] [text-wrap:balance]">
        João Paulo
        <br />
        <span className="text-transparent [-webkit-text-stroke:1.5px_#0d0d0c] dark:[-webkit-text-stroke:1.5px_#f5f5f3]">
          Oliveira
        </span>
      </h1>
      <p className="max-w-[520px] text-base sm:text-[19px] leading-relaxed text-ink-mid dark:text-mid-dark mt-8 sm:mt-14 [text-wrap:pretty]">
        Eight years shipping production web apps end-to-end — React, Vue, TypeScript, and the
        pipelines behind them. Open to remote roles with international teams.
      </p>
    </section>
  );
};

Hero.DisplayName = "Hero";

export default Hero;
