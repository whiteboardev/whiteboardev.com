const Contact = () => {
  return (
    <section id="contact" className="px-5 sm:px-12 pt-16 sm:pt-28 pb-8 sm:pb-12">
      <p className="font-mono text-[13px] tracking-[.14em] text-ink-soft dark:text-soft-dark mb-6">
        GET IN TOUCH
      </p>
      <a
        href="/cdn-cgi/l/email-protection#167c7977796638797a7f60737f64772756667b387b73"
        className="inline-block whitespace-nowrap font-bold tracking-[-.03em] text-[clamp(16px,calc((100vw-100px)/13.5),92px)] border-b-[3px] border-transparent hover:border-current transition-colors"
      >
        <span className="__cf_email__" data-cfemail="d8b2b7b9b7a8f6b7b4b1aebdb1aab9e998a8b5f6b5bd">
          [email&#160;protected]
        </span>
      </a>
      <footer className="mt-16 sm:mt-28 pt-6 border-t border-ink/10 dark:border-paper-dark/15 flex flex-wrap items-center justify-between gap-4 font-mono text-xs tracking-wider text-ink-soft dark:text-soft-dark">
        <span>© 2026 JOÃO PAULO OLIVEIRA</span>
        <div className="flex gap-7">
          <a
            href="https://whiteboardev.com"
            target="_blank"
            className="hover:text-ink dark:hover:text-paper-dark transition-colors"
          >
            WHITEBOARDEV.COM
          </a>
          <a href="#" className="hover:text-ink dark:hover:text-paper-dark transition-colors">
            GITHUB
          </a>
          <a href="#" className="hover:text-ink dark:hover:text-paper-dark transition-colors">
            LINKEDIN
          </a>
        </div>
        <span>NATAL — BRAZIL</span>
      </footer>
    </section>
  );
};

Contact.DisplayName = "Contact";

export default Contact;
