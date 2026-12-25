"use client";

import { useState } from "react";
import { MapPin, Phone, UserRound } from "lucide-react";
import Sidebar from "@/components/dashboard/Sidebar";
import { steps } from "@/lib/content";

const price = null;
const fields = [
  { name: "name", label: "Full name", autoComplete: "name", icon: UserRound },
  { name: "phone", label: "Phone number", autoComplete: "tel", type: "tel", icon: Phone },
  { name: "address", label: "Delivery address", autoComplete: "street-address", icon: MapPin, wide: true },
];

const amount = (share) => (price ? `PHP ${(price * share).toLocaleString()}` : "To be confirmed");
const box = "rounded-2xl border border-ink/10 bg-white p-5 md:p-6";

export default function OrderPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen md:flex">
      <Sidebar />
      <main className="min-w-0 flex-1 p-5 md:p-8">
        <h1 className="font-display text-2xl font-bold">Order and payment</h1>
        <div className="mt-6 grid items-start gap-4 lg:grid-cols-[1.5fr_1fr]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className={box}
          >
            <h2 className="font-bold">Delivery details</h2>
            <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
              {fields.map(({ label, icon: Icon, wide, ...field }) => (
                <label key={field.name} className={wide ? "sm:col-span-2" : ""}>
                  {label}
                  <span className="relative mt-1 block">
                    <Icon size={16} className="absolute top-1/2 left-3.5 -translate-y-1/2 text-ink/40" />
                    <input {...field} required className="w-full rounded-xl border border-ink/15 py-2.5 pr-4 pl-10 text-base outline-none transition focus:border-aqua focus:ring-3 focus:ring-aqua/15" />
                  </span>
                </label>
              ))}
            </div>
            <button className="mt-5 w-full cursor-pointer rounded-full border border-[#d9b45c] bg-ink px-8 py-3 text-sm font-bold text-white transition hover:bg-[#1a3358] active:scale-95 sm:w-auto">Place order</button>
            {sent && <p role="status" className="mt-3 text-sm text-gold">Ordering is still in development. Your order was not sent.</p>}
          </form>
          <div className="space-y-4">
            <section className={box}>
              <h2 className="font-bold">LeveLuk K8</h2>
              <dl className="mt-3 divide-y divide-ink/10 text-sm">
                <div className="flex justify-between gap-4 py-3">
                  <dt>Cash (80%)</dt>
                  <dd className="font-bold text-gold">{amount(0.8)}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt>Pi coin (20% of the value)</dt>
                  <dd className="font-bold text-gold">{amount(0.2)}</dd>
                </div>
              </dl>
              <p className="mt-2 text-sm text-ink/70">The seller will confirm the total and send payment instructions in the chat. Do not pay before that.</p>
            </section>
            <section className={box}>
              <h2 className="font-bold">What happens next</h2>
              <ol className="mt-3 list-inside list-decimal space-y-2 text-sm text-ink/75">
                {steps.map((step) => (
                  <li key={step.title}>{step.title}</li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
