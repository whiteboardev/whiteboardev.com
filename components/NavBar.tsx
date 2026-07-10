"use client";

const NavBar = () => {
  const toggleDarkMode = () => {
    document.documentElement.classList.toggle("dark");
  };

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between px-5 py-5 sm:px-12 border-b border-ink/10 dark:border-paper-dark/15 bg-paper/80 dark:bg-ink/80 backdrop-blur-md">
      <a href="#top" className="font-mono text-sm font-medium tracking-widest">
        JP·O
      </a>
      <nav className="flex gap-4 sm:gap-8 font-mono text-[11px] sm:text-[13px] tracking-wider">
        <a
          href="#work"
          className="text-ink-soft hover:text-ink dark:text-soft-dark dark:hover:text-paper-dark transition-colors"
        >
          WORK
        </a>
        <a
          href="#about"
          className="text-ink-soft hover:text-ink dark:text-soft-dark dark:hover:text-paper-dark transition-colors"
        >
          ABOUT
        </a>
        <a
          href="#contact"
          className="text-ink-soft hover:text-ink dark:text-soft-dark dark:hover:text-paper-dark transition-colors"
        >
          CONTACT
        </a>
      </nav>
      <button
        id="theme-toggle"
        title="Invert"
        className="h-[30px] w-[30px] rounded-full border border-current cursor-pointer [background:linear-gradient(90deg,currentColor_50%,transparent_50%)]"
        onClick={toggleDarkMode}
      ></button>
    </header>
  );
};

NavBar.DisplayName = "NavBar";

export default NavBar;
