import Link from "next/link";
import { Logo } from "@/components/ui/Art";
import { links, site } from "@/lib/content";

const columns = [
  { title: "Explore", items: links },
  {
    title: "Policies",
    items: [
      { href: "/policies/privacy", label: "Privacy policy" },
      { href: "/policies/terms", label: "Terms" },
      { href: "/policies/refunds", label: "Refunds and warranty" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#06101f] px-5 pt-20 pb-8 text-white/70">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <span className="inline-block rounded-2xl bg-white px-4 py-3"><Logo /></span>
            <p className="mt-6 max-w-xs">A water ionizer made with Japan technology, built for your kitchen.</p>
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="font-bold text-white">{column.title}</h2>
              <ul className="mt-4 space-y-3">
                {column.items.map((item) => (
                  <li key={item.href}><Link href={item.href} className="transition hover:text-[#e0b54f]">{item.label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap justify-between gap-4 border-t border-white/15 pt-6 text-sm">
          <p>&copy; 2026 {site.name}</p>
          <p className="flex gap-6"><span>{site.website}</span><span>{site.phone}</span></p>
        </div>
      </div>
    </footer>
  );
}
