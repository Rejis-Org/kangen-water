"use client";

import { useRef, useState } from "react";
import { CreditCard, Droplets, House, MessageCircle, PackageCheck, SlidersHorizontal } from "lucide-react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import Reveal from "@/components/ui/Reveal";
import { features, steps } from "@/lib/content";

const icons = [Droplets, SlidersHorizontal, House];
const stepIcons = [MessageCircle, PackageCheck, CreditCard];
const slide = {
  enter: (dir) => ({ opacity: 0, x: dir * 60 }),
  show: { opacity: 1, x: 0 },
  leave: (dir) => ({ opacity: 0, x: dir * -60 }),
};

export default function Features() {
  const [[active, dir], setStep] = useState([0, 1]);
  const order = useRef(null);
  const inView = useInView(order, { amount: 0.5 });
  const reduced = useReducedMotion();
  const Icon = stepIcons[active];
  const go = (i) => setStep([i, i > active ? 1 : -1]);

  return (
    <>
      <section id="features" className="mx-auto max-w-5xl px-5 py-12 md:py-24">
        <Reveal>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">About the machine</h2>
        </Reveal>
        <div className="mt-8">
          {features.map((item, i) => {
            const FeatureIcon = icons[i];
            return (
              <Reveal key={item.title} x={i % 2 ? 60 : -60}>
                <div className="group grid items-center gap-3 border-t border-ink/15 py-6 md:grid-cols-[3rem_1fr_1.4fr]">
                  <FeatureIcon size={28} strokeWidth={1.5} className="text-aqua transition duration-500 group-hover:scale-125" />
                  <h3 className="font-display text-xl font-bold transition duration-500 group-hover:translate-x-2">{item.title}</h3>
                  <p className="text-ink/75">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
      <section id="order" ref={order} className="bg-white px-5 py-12 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">How to order</h2>
          <ol className="mt-8 space-y-4 text-left md:hidden">
            {steps.map((step, i) => {
              const StepIcon = stepIcons[i];
              return (
                <li key={step.title} className="flex gap-4 rounded-2xl bg-night p-4">
                  <StepIcon size={24} className="shrink-0 text-gold" />
                  <div>
                    <h3 className="font-bold">{step.title}</h3>
                    <p className="text-ink/75">{step.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="relative mt-12 hidden md:block">
            <div className="absolute inset-x-[16.66%] top-7 h-0.5 bg-ink/10">
              <motion.div className="h-full origin-left bg-linear-to-r from-aqua to-gold" initial={false} animate={{ scaleX: active / (steps.length - 1) }} transition={{ duration: 0.7, ease: "easeInOut" }} />
            </div>
            <ol className="relative grid grid-cols-3">
              {steps.map((step, i) => {
                const StepIcon = stepIcons[i];
                return (
                  <li key={step.title}>
                    <button onClick={() => go(i)} aria-pressed={active === i} className="group flex w-full cursor-pointer flex-col items-center gap-3 px-1">
                      <span className={`flex size-14 items-center justify-center rounded-full border transition duration-500 group-hover:scale-110 ${i <= active ? "border-transparent bg-ink text-white" : "border-ink/15 bg-white text-ink/50"} ${i === active ? "ring-4 ring-gold/40" : ""}`}>
                        <StepIcon size={22} />
                      </span>
                      <span className={`text-sm font-bold ${i === active ? "" : "text-ink/50"}`}>{step.title}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
          <div className="relative mt-10 hidden overflow-hidden rounded-3xl bg-night md:block">
            <AnimatePresence mode="wait" initial={false} custom={dir}>
              <motion.div key={active} custom={dir} variants={slide} initial="enter" animate="show" exit="leave" transition={{ duration: 0.35, ease: "easeOut" }} className="flex min-h-56 flex-col items-center justify-center gap-4 p-8">
                <Icon size={48} strokeWidth={1.25} className="text-gold" />
                <p className="max-w-sm text-lg">{steps[active].text}</p>
              </motion.div>
            </AnimatePresence>
            {!reduced && (
              <motion.span key={`${active}-${inView}`} className="absolute bottom-0 left-0 h-1 w-full origin-left bg-gold" initial={{ scaleX: 0 }} animate={{ scaleX: inView ? 1 : 0 }} transition={{ duration: 5, ease: "linear" }} onAnimationComplete={() => inView && setStep([(active + 1) % steps.length, 1])} />
            )}
          </div>
        </div>
      </section>
    </>
  );
}
