"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Paperclip, SendHorizontal, UserRound } from "lucide-react";
import { motion } from "motion/react";

const start = [{ id: 1, mine: false, text: "Hello! How can we help you with your Kangen Water order?" }];
const quick = ["How much is the machine?", "How do I pay with Pi?", "Do you deliver?"];

export default function ChatWindow() {
  const [messages, setMessages] = useState(start);
  const [text, setText] = useState("");
  const [notice, setNotice] = useState("Preview only. Messages are not sent yet.");
  const end = useRef(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [messages]);

  function send(value) {
    if (!value.trim()) return;
    setMessages((list) => [...list, { id: list.length + 1, mine: true, text: value.trim() }]);
    setText("");
  }

  return (
    <section className="flex min-h-0 min-w-0 flex-1 gap-4 md:p-6">
      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-white md:rounded-2xl md:border md:border-ink/10">
        <header className="flex items-center gap-3 border-b border-ink/10 px-5 py-3">
          <span className="flex size-10 items-center justify-center rounded-full bg-ink text-white">
            <UserRound size={20} />
          </span>
          <div>
            <h1 className="text-lg font-bold">Chat with the seller</h1>
            <p role="status" className="text-sm text-ink/70">{notice}</p>
          </div>
        </header>
        <div role="log" className="flex-1 space-y-3 overflow-y-auto bg-night p-5">
          {messages.map((message) => (
            <motion.p key={message.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`w-fit max-w-[80%] rounded-2xl px-5 py-3 text-base break-words md:max-w-lg md:text-lg ${message.mine ? "ml-auto rounded-br-sm bg-ink text-white" : "rounded-bl-sm border border-ink/10 bg-white"}`}>
              {message.text}
            </motion.p>
          ))}
          <div ref={end} />
        </div>
        <div className="flex flex-wrap gap-2 border-t border-ink/10 px-4 pt-3 md:flex-nowrap md:overflow-x-auto">
          {quick.map((item) => (
            <button key={item} onClick={() => send(item)} className="cursor-pointer rounded-full border border-ink/15 px-3 py-1.5 text-sm font-semibold whitespace-nowrap md:px-4 md:py-2 transition hover:border-ink hover:bg-ink hover:text-white">
              {item}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(text);
          }}
          className="flex items-center gap-2 p-4"
        >
          <button type="button" aria-label="Attach file" onClick={() => setNotice("File attachments are still in development.")} className="cursor-pointer p-2 text-ink/60 hover:text-ink">
            <Paperclip size={20} />
          </button>
          <input value={text} onChange={(e) => setText(e.target.value)} aria-label="Message" placeholder="Type a message" className="min-w-0 flex-1 rounded-full border border-ink/15 px-4 py-2.5 outline-none focus:border-aqua" />
          <button aria-label="Send" className="cursor-pointer rounded-full bg-ink p-3 text-white transition hover:bg-[#1a3358] active:scale-90">
            <SendHorizontal size={18} />
          </button>
        </form>
      </div>
    <aside className="hidden w-80 shrink-0 space-y-4 overflow-y-auto xl:block">
        <div className="rounded-2xl border border-ink/10 bg-white p-5">
          <h2 className="text-lg font-bold">LeveLuk K8</h2>
          <Image src="/images/machine.png" alt="Sample water ionizer" width={1254} height={1254} sizes="280px" className="mx-auto mt-3 w-48" />
          <p className="mt-3 text-ink/75">Pay 80% in cash and 20% in Pi coin.</p>
          <Link href="/order" className="mt-4 block rounded-full border border-[#d9b45c] bg-ink py-3 text-center font-bold text-white transition hover:bg-[#1a3358]">Order now</Link>
        </div>
        <p className="rounded-2xl border border-gold/30 bg-gold/10 p-5">Do not pay until the seller confirms the total.</p>
      </aside>
    </section>
  );
}
