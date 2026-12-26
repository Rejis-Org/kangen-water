"use client";

import Image from "next/image";
import { MessageCircle, ShoppingCart } from "lucide-react";
import { motion } from "motion/react";
import Button from "@/components/ui/Button";

const ease = [0.22, 1, 0.36, 1];
const words = "Kangen Water, at home".split(" ");

function Kitchen({ className }) {
  return <Image src="/images/kitchen.jpg" alt="Sample water ionizer on a kitchen counter" fill sizes="100vw" className={`object-cover ${className ?? ""}`} />;
}

function Caption() {
  return (
    <>
      <h2 className="font-display text-3xl font-bold sm:text-4xl">Fresh from your own counter</h2>
      <p className="mt-3 text-lg text-white/85">Fill a glass or a pot right beside your sink.</p>
    </>
  );
}

export default function Hero() {
  return (
    <>
      <section className="overflow-hidden bg-[linear-gradient(180deg,#fff_295px,#e9ebf0_315px,#b9bfcc_338px,#737b90_362px,#3a4257_386px,#151c2d_410px,#080e1b_435px)] md:bg-[linear-gradient(90deg,#fff_45%,#d5d9e1_48%,#7d8598_51%,#2a3247_54%,#080e1b_58%)]">
        <div className="mx-auto grid max-w-6xl content-start items-center px-5 pt-5 max-md:min-h-[calc(100svh-2.5rem)] md:min-h-[calc(100svh-4.5rem)] md:grid-cols-2 md:content-center md:gap-8">
          <div className="relative z-10 text-center md:text-left">
            <h1 className="font-display text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl lg:text-7xl">
              {words.map((word, i) => (
                <motion.span key={i} initial={{ opacity: 0, y: 30, filter: "blur(12px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.9, delay: 0.2 + i * 0.15, ease }} className="mr-[0.25em] inline-block">
                  {word}
                </motion.span>
              ))}
            </h1>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.9, ease }}>
              <p className="mx-auto mt-4 max-w-md text-lg text-ink/75 md:mx-0 lg:text-xl">A water ionizer made with Japan technology, built for your kitchen.</p>
              <p className="mt-3 font-bold text-gold lg:text-lg">LeveLuk K8: pay 80% cash and 20% Pi coin</p>
              <div className="mt-4 flex flex-wrap justify-center gap-3 md:mt-6 md:justify-start">
                <Button href="/order"><ShoppingCart size={18} />Order now</Button>
                <Button href="/chats" variant="outline"><MessageCircle size={18} />Message us</Button>
              </div>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5, ease }} className="-mx-5 mt-12 md:mx-0 md:mt-0 md:pl-10">
            <video src="/hero.mp4" autoPlay muted loop playsInline preload="auto" aria-label="Sample video of a water ionizer filling a glass" className="mx-auto block aspect-[4/5] w-full max-w-lg object-cover object-bottom max-md:aspect-square max-md:object-[center_75%] [mask-image:linear-gradient(transparent,black_18%)] md:[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent),linear-gradient(transparent,black_10%,black_90%,transparent)] md:[mask-composite:intersect] lg:mx-0 lg:h-[min(calc(100svh-4.5rem),54rem)] lg:w-auto lg:max-w-none" />
          </motion.div>
        </div>
      </section>

      <section className="bg-[#06101f] text-white md:hidden">
        <motion.div initial="hide" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
          <motion.div variants={{ hide: { clipPath: "inset(30% 0%)" }, show: { clipPath: "inset(0% 0%)" } }} transition={{ duration: 1.2, ease }} className="relative aspect-video overflow-hidden">
            <motion.div variants={{ hide: { scale: 1.3 }, show: { scale: 1 } }} transition={{ duration: 3, ease }} className="relative h-full">
              <Kitchen />
            </motion.div>
          </motion.div>
        </motion.div>
        <div className="px-5 py-10 text-center">
          <Caption />
        </div>
      </section>

      <section className="relative hidden h-[calc(100svh-4.5rem)] overflow-hidden bg-[#06101f] md:block">
        <motion.div initial={{ scale: 1.1, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1.6, ease }} className="relative h-full">
          <Kitchen />
        </motion.div>
        <div className="absolute inset-0 bg-linear-to-t from-[#06101f]/90 via-transparent" />
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3, ease }} className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-5 pb-16 text-white">
          <Caption />
        </motion.div>
      </section>
    </>
  );
}
