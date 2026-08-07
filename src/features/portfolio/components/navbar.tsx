"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "#home", label: "Home" },
  { href: "#sobre", label: "Sobre" },
  { href: "#projects", label: "Projetos" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contato" },
];

export function Navbar() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-black/70 px-5 py-4 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-end">
        <div className="flex items-center gap-1 rounded-full border border-white/10 bg-black/50 p-1">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-full px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-zinc-400 transition hover:bg-white hover:text-black sm:px-4">
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
