"use client";

import { useRef } from "react";
import Image from "next/image";
import { MessageCircle, ShoppingCart } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import Button from "@/components/ui/Button";

const ease = [0.22, 1, 0.36, 1];
const words = "Kangen Water, at home".split(" ");

function Kitchen({ className }) {
  return <Image src="/images/kitchen.png" alt="Sample water ionizer on a kitchen counter" fill sizes="100vw" className={`object-cover ${className ?? ""}`} />;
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
  const hero = useRef(null);
  const film = useRef(null);
  const { scrollYProgress: intro } = useScroll({ target: hero, offset: ["start start", "end end"] });
  const { scrollYProgress: play } = useScroll({ target: film, offset: ["start start", "end end"] });
  const textY = useTransform(intro, [0, 0.6], [0, -60]);
  const textOpacity = useTransform(intro, [0.15, 0.6], [1, 0]);
  const scale = useTransform(intro, [0, 0.8], [1, 1.15]);
  const clipPath = useTransform(play, [0, 0.55], ["inset(14% 9% round 32px)", "inset(0% 0% round 0px)"]);
  const zoom = useTransform(play, [0, 1], [1.25, 1]);
  const captionOpacity = useTransform(play, [0.5, 0.75], [0, 1]);
  const captionY = useTransform(play, [0.5, 0.75], [60, 0]);

  return (
    <>
      <section ref={hero} className="relative -mt-18 md:h-[160svh] bg-[linear-gradient(#fff,#e6e9ee)]">
        <div className="mx-auto grid max-w-6xl content-start items-center gap-4 max-md:min-h-[calc(100svh+2rem)] overflow-hidden md:sticky md:top-0 md:h-svh md:grid-rows-[auto_1fr] px-5 pt-24 pb-6 lg:grid-cols-[1fr_1.1fr] lg:grid-rows-1 lg:pt-18">
          <motion.div style={{ y: textY, opacity: textOpacity }} className="relative z-10 text-center max-md:!transform-none max-md:!opacity-100 lg:text-left">
            <h1 className="font-display text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {words.map((word, i) => (
                <motion.span key={i} initial={{ opacity: 0, y: 30, filter: "blur(12px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.9, delay: 0.2 + i * 0.15, ease }} className="mr-[0.25em] inline-block">
                  {word}
                </motion.span>
              ))}
            </h1>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.9, ease }}>
              <p className="mx-auto mt-4 max-w-md text-lg text-ink/75 lg:mx-0">A water ionizer made with Japan technology, built for your kitchen.</p>
              <p className="mt-3 font-bold md:hidden">LeveLuk K8: pay 80% cash and 20% Pi coin</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
                <Button href="/order"><ShoppingCart size={18} />Order now</Button>
                <Button href="/chats" variant="outline"><MessageCircle size={18} />Message us</Button>
              </div>
            </motion.div>
          </motion.div>
          <motion.div style={{ scale }} className="relative h-72 min-h-0 w-full max-md:!transform-none md:h-full lg:h-[75svh]">
            <motion.div initial={{ opacity: 0, y: 80, scale: 0.8, filter: "blur(20px)" }} animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }} transition={{ duration: 1.8, ease }} className="relative h-full">
              <Image src="/images/machine.png" alt="Sample water ionizer filling a glass" fill priority sizes="(min-width: 1024px) 600px, 100vw" className="object-contain drop-shadow-[0_35px_35px_rgb(16_32_58/0.25)]" />
            </motion.div>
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

      <section ref={film} className="hidden h-[230vh] bg-[#06101f] md:block">
        <div className="sticky top-0 h-svh overflow-hidden">
          <motion.div style={{ clipPath }} className="relative h-full">
            <motion.div style={{ scale: zoom }} className="relative h-full">
              <Kitchen />
            </motion.div>
            <div className="absolute inset-0 bg-linear-to-t from-[#06101f]/90 via-transparent" />
          </motion.div>
          <motion.div style={{ opacity: captionOpacity, y: captionY }} className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-5 pb-16 text-white">
            <Caption />
          </motion.div>
        </div>
      </section>
    </>
  );
}
