export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/10 px-6 py-10 text-center text-sm text-zinc-500">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/20 to-transparent" />
      <p>© {new Date().getFullYear()} Portfólio — engenharia de software, arquitetura e design de sistemas.</p>
    </footer>
  );
}
