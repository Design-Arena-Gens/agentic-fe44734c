import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk"
});

export const metadata: Metadata = {
  title: "Swing Trading Playbook",
  description:
    "Interactive guide inspired by Alan Farley's swing trading frameworks, distilled for modern markets."
};

const navLinks = [
  { href: "#roadmap", label: "Roadmap" },
  { href: "#setups", label: "Setups" },
  { href: "#management", label: "Management" },
  { href: "#playbook", label: "Playbook" },
  { href: "#resources", label: "Resources" }
];

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-slate-950 text-slate-100 font-sans antialiased">
        <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <Link href="#" className="text-lg font-semibold tracking-wide">
              Swing Trading Playbook
            </Link>
            <nav className="hidden items-center gap-6 text-sm font-medium text-slate-200 md:flex">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="hover:text-primary-300">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="border-t border-white/10 bg-slate-950/80">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
            <p>Inspired by Alan S. Farley&apos;s &quot;The Master Swing Trader&quot;.</p>
            <p>Built for educational purposes. Practice disciplined risk management.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
