const Skills = () => {
  const skills = [
    "REACT / NEXT.JS",
    "VUE 3 / NUXT",
    "TYPESCRIPT",
    "NODE.JS",
    "LARAVEL",
    "SSR",
    "TAILWIND",
    "POSTGRESQL",
    "CI/CD",
    "REST APIS",
  ];

  return (
    <div className="overflow-hidden whitespace-nowrap border-b border-ink/10 dark:border-paper-dark/15 py-4">
      <div
        id="marquee"
        className="inline-flex gap-12 animate-marquee font-mono text-[13px] tracking-[.1em] text-ink-soft dark:text-soft-dark"
      >
        {[...skills, ...skills].map((skill, i) => (
          <span className="ml-11" key={i}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

Skills.DisplayName = "Skills";

export default Skills;
