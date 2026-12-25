"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Logo } from "@/components/ui/Art";

const input = "w-full rounded-xl border border-ink/15 bg-white py-2.5 pr-11 pl-10 text-base outline-none transition focus:border-aqua focus:ring-3 focus:ring-aqua/15";

function Field({ label, icon: Icon, children, ...props }) {
  return (
    <div>
      <label htmlFor={props.name} className="font-semibold">{label}</label>
      <div className="relative mt-1">
        <Icon size={16} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink/40" />
        <input id={props.name} required className={input} {...props} />
        {children}
      </div>
    </div>
  );
}

const slogans = [
  ["Fresh from your own counter", "Fill a glass or a pot right beside your sink."],
  ["Made with Japan technology", "A water ionizer built for your kitchen."],
  ["Choose your water", "Pick the setting you need from the front panel."],
  ["Made for home", "Connects to your kitchen faucet."],
];

function Slogan() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1 + Math.floor(Math.random() * (slogans.length - 1))) % slogans.length), 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence mode="wait">
      <motion.div key={index} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -28 }} transition={{ duration: 0.7, ease: "easeInOut" }}>
        <p className="font-display text-4xl font-bold">{slogans[index][0]}</p>
        <p className="mt-3 text-lg text-white/85">{slogans[index][1]}</p>
      </motion.div>
    </AnimatePresence>
  );
}

export default function AuthForm({ mode = "login" }) {
  const signup = mode === "signup";
  const [show, setShow] = useState(false);
  const [notice, setNotice] = useState("");
  const type = show ? "text" : "password";

  function handleSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.target);
    if (signup && data.get("password") !== data.get("confirm")) {
      setNotice("Passwords do not match.");
      return;
    }
    setNotice("Accounts are not working yet. This is a preview.");
  }

  return (
    <MotionConfig reducedMotion="user">
      <main className="flex min-h-svh items-center justify-center bg-[linear-gradient(#fff,#e6e9ee)] px-5 py-8 lg:grid lg:grid-cols-[1.2fr_1fr] lg:items-stretch lg:p-0">
        <aside className="relative hidden overflow-hidden bg-[#06101f] lg:block">
          <motion.div initial={{ scale: 1.2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 2.5, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0">
            <Image src="/images/kitchen.png" alt="Sample water ionizer on a kitchen counter" fill priority sizes="55vw" className="object-cover object-[85%_center]" />
          </motion.div>
          <div className="absolute inset-0 bg-linear-to-t from-[#06101f]/90 via-[#06101f]/10" />
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 1 }} className="absolute inset-x-0 bottom-0 p-12 text-white">
            <Slogan />
          </motion.div>
        </aside>
        <div className="flex w-full items-center justify-center lg:px-10 lg:py-10">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="w-full max-w-sm rounded-3xl border border-ink/10 bg-white/80 p-7 shadow-xl shadow-ink/10">
          <Link href="/" className="flex justify-center">
            <Logo />
          </Link>
          <h1 className="mt-5 text-center font-display text-2xl font-bold">{signup ? "Create account" : "Log in"}</h1>
          <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-sm">
            {signup && <Field label="Full name" icon={User} name="name" autoComplete="name" />}
            <Field label="Email" icon={Mail} name="email" type="email" autoComplete="email" />
            <Field label="Password" icon={Lock} name="password" type={type} minLength={8} autoComplete={signup ? "new-password" : "current-password"}>
              <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} className="absolute inset-y-0 right-0 cursor-pointer px-3.5 text-ink/50 hover:text-ink">
                {show ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </Field>
            {signup && <Field label="Confirm password" icon={Lock} name="confirm" type={type} minLength={8} autoComplete="new-password" />}
            <button className="w-full cursor-pointer rounded-full border border-[#d9b45c] bg-ink py-3 font-bold text-white transition hover:bg-[#1a3358] active:scale-[0.98]">
              {signup ? "Create account" : "Log in"}
            </button>
            {notice && <p role="status" className="text-center text-aqua">{notice}</p>}
          </form>
          <p className="mt-5 text-center text-sm text-ink/75">
            {signup ? "Already have an account? " : "No account yet? "}
            <Link href={signup ? "/login" : "/signup"} className="font-bold text-aqua">
              {signup ? "Log in" : "Sign up"}
            </Link>
          </p>
        </motion.div>
        </div>
      </main>
    </MotionConfig>
  );
}
