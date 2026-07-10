"use client";

import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import WorkExperience from "@/components/WorkExperience";
import About from "@/components/About";
import Script from "vinext/shims/script";
import Contact from "@/components/Contact";
import Lenis from "lenis";

export default function Home() {
  // Initialize Lenis
  const lenis = new Lenis({
    autoRaf: true,
  });

  return (
    <>
      <NavBar />
      <Hero />
      <Skills />
      <WorkExperience />
      <About />
      <Contact />
      <Script
        data-cfasync="false"
        src="/cdn-cgi/scripts/5c5dd728/cloudflare-static/email-decode.min.js"
      />
    </>
  );
}
