const styles = {
  solid: "border-[#d9b45c] bg-ink text-white hover:bg-[#1a3358]",
  outline: "border-ink/25 bg-white/70 text-ink hover:border-ink",
};

export default function Button({ href, variant = "solid", children }) {
  return (
    <a href={href} className={`relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border px-6 py-3 text-sm font-bold whitespace-nowrap transition duration-300 after:absolute after:inset-y-0 after:-left-1/2 after:w-1/3 after:-skew-x-12 after:bg-white/30 after:transition-all after:duration-700 hover:shadow-lg hover:shadow-ink/20 hover:after:left-[130%] active:scale-95 ${styles[variant]}`}>
      {children}
    </a>
  );
}
