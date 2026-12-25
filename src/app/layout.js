import { Manrope, Sora } from "next/font/google";
import "./globals.css";

const body = Manrope({ subsets: ["latin"], variable: "--font-body" });
const head = Sora({ subsets: ["latin"], variable: "--font-head" });

export const metadata = {
  title: "Kangen Water",
  description: "Kangen Water machine from Japan. Order with cash and Pi.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${body.variable} ${head.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}

