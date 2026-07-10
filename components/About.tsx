"use client";

const About = () => {
  const jobs = [
    {
      years: "2021 — NOW",
      role: "Web Developer",
      company: "SpecBooks, Remote",
      summary:
        "AI-powered data importers, Angular-to-Vue migration, shared component library, and platform-wide SEO and visual standards.",
    },
    {
      years: "2020 — 2021",
      role: "Senior Web Developer",
      company: "Hive Group, São Paulo",
      summary:
        "Led frontend and backend teams, built CI/CD for web and mobile, and drove JAMStack adoption for client work.",
    },
    {
      years: "2016 — 2020",
      role: "Frontend Developer",
      company: "Velit Tech, Natal",
      summary:
        "Grew from R&D into leading the frontend team; set UI/UX standards, agile workflows, and release pipelines. Returned in 2026 as a contractor.",
    },
  ];
  return (
    <section
      id="about"
      className="border-b border-ink/10 dark:border-paper-dark/15 px-5 sm:px-12 py-14 sm:py-24 grid gap-8 sm:gap-16 [grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr))]"
    >
      <div>
        <h2 className="font-mono text-[13px] tracking-[.14em] text-ink-soft dark:text-soft-dark mb-8">
          EXPERIENCE
        </h2>
        <p className="max-w-[360px] text-[22px] leading-normal tracking-[-.01em] [text-wrap:pretty]">
          From R&amp;D intern to leading frontend teams — I build products, not just interfaces.
        </p>
      </div>
      <div id="jobs" className="flex flex-col">
        {jobs.map((job, index) => (
          <div
            key={index}
            className="grid grid-cols-[clamp(88px,20vw,140px)_1fr] gap-3.5 sm:gap-6 py-6 border-t border-ink/10 dark:border-paper-dark/15"
          >
            <span className="font-mono text-xs leading-[1.8] text-ink-soft dark:text-soft-dark">
              {job.years}
            </span>
            <div>
              <div className="text-lg font-medium mb-1.5">
                {job.role}{" "}
                <span className="font-normal text-ink-soft dark:text-soft-dark">
                  — {job.company}
                </span>
              </div>
              <p className="text-[14.5px] leading-relaxed text-ink-mid dark:text-mid-dark [text-wrap:pretty]">
                {job.summary}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

About.DisplayName = "About";

export default About;
