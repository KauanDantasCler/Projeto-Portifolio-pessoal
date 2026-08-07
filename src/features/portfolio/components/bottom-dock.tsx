"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Network, Cpu, Code2, Mail } from "lucide-react";

const links = [
  { href: "/", label: "Home", icon: LayoutGrid },
  { href: "#projects", label: "Projetos", icon: Code2 },
  { href: "#experience", label: "Sobre", icon: Network },
  { href: "#skills", label: "Skills", icon: Cpu },
  { href: "#contact", label: "Contato", icon: Mail },
];

export function BottomDock() {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) return null;

  return (
    <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 rounded-full bg-zinc-900/80 border border-zinc-800 backdrop-blur-xl p-2 px-4 shadow-2xl flex items-center gap-2">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="relative p-3 rounded-full text-zinc-400 hover:text-sky-400 hover:bg-zinc-800 transition-all group flex items-center gap-2"
        >
          <link.icon className="w-5 h-5" />
          <span className="font-mono text-xs hidden md:block">{link.label}</span>
        </Link>
      ))}
    </nav>
  );
}
