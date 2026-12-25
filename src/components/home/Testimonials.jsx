"use client";

import { useState } from "react";
import { Send, UserRound } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { comments } from "@/lib/content";

const input = "w-full rounded-xl border border-ink/15 bg-[rgb(244_248_255/0.7)] px-4 py-3 outline-none focus:border-aqua";

export default function Testimonials() {
  const [list, setList] = useState(comments);

  function handleSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.target);
    setList([{ name: data.get("name"), text: data.get("text") }, ...list]);
    e.target.reset();
  }

  return (
    <section id="comments" className="mx-auto grid max-w-6xl gap-10 px-5 py-24 lg:grid-cols-[1.3fr_1fr]">
      <Reveal x={-50}>
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Customer comments</h2>
        <div className="mt-10 space-y-4">
          {list.slice(0, 4).map((comment, i) => (
            <figure key={list.length - i} className="glass rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-2 text-lg tracking-widest text-[#c99a35]">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <blockquote className="break-words text-ink/80">{comment.text}</blockquote>
              <figcaption className="mt-4 flex items-center gap-3 font-bold text-gold"><span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ink/10 text-ink/50"><UserRound size={24} /></span>{comment.name}</figcaption>
            </figure>
          ))}
        </div>
      </Reveal>
      <Reveal delay={0.15}>
        <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl glass p-7">
          <h3 className="font-display text-xl font-bold">Send your feedback</h3>
          <input name="name" required maxLength={60} aria-label="Your name" placeholder="Your name" className={input} />
          <textarea name="text" required maxLength={300} rows={4} aria-label="Comment" placeholder="Your comment" className={input} />
          <button className="flex w-full items-center justify-center gap-2 rounded-full bg-gold py-3 font-bold text-night transition hover:brightness-110">
            <Send size={18} />
            Send
          </button>
          <p className="text-xs text-ink/80">Preview only. Comments are not saved yet.</p>
        </form>
      </Reveal>
    </section>
  );
}
