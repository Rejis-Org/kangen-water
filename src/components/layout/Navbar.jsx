"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import Button from "@/components/ui/Button";
import { Logo } from "@/components/ui/Art";
import { links } from "@/lib/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 20));

  return (
    <header className={`sticky top-0 z-20 border-b transition ${scrolled || open ? "border-ink/10 bg-ink/0 bg-[rgb(244_248_255/0.94)] backdrop-blur-xl" : "border-transparent"}`}>
      <nav className="mx-auto grid h-18 max-w-6xl grid-cols-[1fr_auto] items-center gap-4 px-5 md:grid-cols-[1fr_auto_1fr]">
        <a href="/">
          <Logo />
        </a>
        <div className="hidden gap-8 text-sm font-semibold text-ink/80 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-gold">{link.label}</a>
          ))}
        </div>
        <div className="hidden justify-end gap-3 md:flex">
          <Button href="/login" variant="outline">Log in</Button>
          <Button href="/order">Order now</Button>
        </div>
        <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="p-2 md:hidden">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div onClick={() => setOpen(false)} className="flex flex-col gap-4 px-5 pb-5 font-semibold md:hidden">
          {[...links, { href: "/login", label: "Log in" }, { href: "/order", label: "Order now" }].map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </div>
      )}
    </header>
  );
}
