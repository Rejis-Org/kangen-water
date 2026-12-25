"use client";

import { useState } from "react";
import Link from "next/link";
import { CircleCheck, FileText, History, Plus, ShoppingBag, Truck, UserRound, Wallet } from "lucide-react";
import Sidebar from "@/components/dashboard/Sidebar";

const stats = [
  { label: "Orders", value: "1", icon: ShoppingBag },
  { label: "To pay", value: "1", icon: Wallet },
  { label: "Delivered", value: "0", icon: CircleCheck },
];

const actions = [
  { label: "Track delivery", icon: Truck },
  { label: "Payment history", icon: History },
  { label: "Receipts", icon: FileText },
  { label: "Edit profile", icon: UserRound },
];

const orders = [{ id: "Sample-001", item: "LeveLuk K8", payment: "80% cash, 20% Pi", status: "Waiting for payment" }];

const box = "rounded-2xl border border-ink/10 bg-white";

export default function DashboardPage() {
  const [notice, setNotice] = useState("");

  return (
    <div className="min-h-screen md:flex">
      <Sidebar />
      <main className="min-w-0 flex-1 p-5 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-display text-2xl font-bold">My dashboard</h1>
          <Link href="/order" className="flex items-center gap-2 rounded-full border border-[#d9b45c] bg-ink px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#1a3358] active:scale-95">
            <Plus size={16} />
            New order
          </Link>
        </div>
        <dl className="mt-6 grid gap-4 sm:grid-cols-3">
          {stats.map(({ label, value, icon: Icon }) => (
            <div key={label} className={`${box} flex items-center gap-4 p-5`}>
              <Icon size={24} className="text-aqua" />
              <div>
                <dt className="text-sm text-ink/70">{label}</dt>
                <dd className="font-display text-2xl font-bold">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {actions.map(({ label, icon: Icon }) => (
            <button key={label} onClick={() => setNotice(`${label} is still in development.`)} className={`${box} flex cursor-pointer items-center gap-3 p-4 text-left text-sm font-semibold transition hover:-translate-y-0.5 hover:border-ink/40 hover:shadow-md active:scale-95`}>
              <Icon size={18} className="shrink-0 text-gold" />
              {label}
            </button>
          ))}
        </div>
        <p role="status" className="mt-3 min-h-5 text-sm text-gold">{notice}</p>
        <section className={`${box} mt-3`}>
          <h2 className="border-b border-ink/10 px-5 py-4 font-bold">My orders</h2>
          <ul className="divide-y divide-ink/10">
            {orders.map((order) => (
              <li key={order.id} className="grid gap-2 px-5 py-4 text-sm transition hover:bg-ink/3 sm:grid-cols-[1fr_1fr_1.3fr_auto] sm:items-center">
                <span className="font-bold">{order.id}</span>
                <span>{order.item}</span>
                <span className="text-ink/70">{order.payment}</span>
                <span className="w-fit rounded-full bg-gold/15 px-3 py-1 font-semibold text-gold">{order.status}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
