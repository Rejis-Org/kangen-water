"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, CircleHelp, LayoutDashboard, LogOut, Settings, Menu, MessageCircle, ShoppingCart, X } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Logo } from "@/components/ui/Art";

const items = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/chats", label: "Chats", icon: MessageCircle },
  { href: "/order", label: "Order", icon: ShoppingCart },
];

const extras = [
  { label: "Notifications", icon: Bell },
  { label: "Settings", icon: Settings },
  { label: "Help", icon: CircleHelp },
];

function Menus({ id, onSelect }) {
  const path = usePathname();
  const [hover, setHover] = useState(null);
  const [notice, setNotice] = useState("");

  return (
    <>
      <nav className="mt-2 space-y-1 md:mt-8" onMouseLeave={() => setHover(null)}>
        {items.map(({ href, label, icon: Icon }) => {
          const active = path === href;
          return (
            <Link key={href} href={href} onClick={onSelect} onMouseEnter={() => setHover(href)} aria-current={active ? "page" : undefined} className={`group relative flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${active ? "bg-ink text-white" : "text-ink/75 hover:text-ink"}`}>
              {hover === href && !active && <motion.span layoutId={id} className="absolute inset-0 rounded-xl bg-ink/8" transition={{ type: "spring", stiffness: 400, damping: 35 }} />}
              <Icon size={18} className={`relative transition-transform group-hover:scale-110 ${active ? "text-[#e0b54f]" : ""}`} />
              <span className="relative transition-transform group-hover:translate-x-1">{label}</span>
            </Link>
          );
        })}
      </nav>
      <hr className="my-4 border-ink/10" />
      <div className="space-y-1">
        {extras.map(({ label, icon: Icon }) => (
          <button key={label} onClick={() => setNotice(`${label} is still in development.`)} className="group flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold text-ink/75 transition hover:bg-ink/8 hover:text-ink">
            <Icon size={18} className="transition-transform group-hover:scale-110" />
            <span className="transition-transform group-hover:translate-x-1">{label}</span>
          </button>
        ))}
        <p role="status" className="px-4 text-xs text-gold">{notice}</p>
      </div>
      <hr className="mt-auto mb-4 border-ink/10" />
      <Link href="/login" className="flex items-center justify-center gap-2 rounded-full border border-red-700/25 py-3 text-sm font-bold text-red-700 transition hover:border-red-700 hover:bg-red-700 hover:text-white active:scale-95">
        <LogOut size={16} />
        Log out
      </Link>
    </>
  );
}

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <aside className="flex shrink-0 flex-col border-b border-ink/10 bg-white px-4 py-3 md:sticky md:top-0 md:h-svh md:w-60 md:overflow-y-auto md:border-r md:border-b-0 md:py-6">
        <div className="flex items-center justify-between md:px-2">
          <Link href="/">
            <Logo />
          </Link>
          <button onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} className="p-2 md:hidden">
            <Menu />
          </button>
        </div>
        <div className="hidden flex-1 flex-col md:flex">
          <Menus id="desktop" />
        </div>
      </aside>
      <AnimatePresence>
        {open && (
          <motion.div key="shade" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-ink/40 md:hidden" />
        )}
        {open && (
          <motion.div key="drawer" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.35, ease: "easeInOut" }} className="fixed inset-y-0 right-0 z-50 flex w-72 max-w-[80vw] flex-col overflow-y-auto bg-white px-5 pt-3 pb-5 shadow-2xl md:hidden">
            <div className="flex justify-end">
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="p-2">
                <X />
              </button>
            </div>
            <Menus id="mobile" onSelect={() => setOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
