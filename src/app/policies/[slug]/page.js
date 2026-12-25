import Link from "next/link";
import { notFound } from "next/navigation";

const titles = { privacy: "Privacy policy", terms: "Terms", refunds: "Refunds and warranty" };

export function generateStaticParams() {
  return Object.keys(titles).map((slug) => ({ slug }));
}

export default async function PolicyPage({ params }) {
  const { slug } = await params;
  if (!titles[slug]) notFound();

  return (
    <main className="mx-auto max-w-2xl px-5 py-20">
      <Link href="/" className="text-aqua">Back to home</Link>
      <h1 className="mt-6 font-display text-4xl font-bold text-gold">{titles[slug]}</h1>
      <p className="mt-4 text-ink/80">This policy is still being prepared with the seller. Message us for questions.</p>
    </main>
  );
}
