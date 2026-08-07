import Link from "next/link";
import { signOut } from "@/../auth";
import { ArrowLeft, LogOut } from "lucide-react";

interface AdminHeaderProps {
  title: string;
  backHref?: string;
  showBack?: boolean;
}

export function AdminHeader({ title, backHref = "/admin/dashboard", showBack = true }: AdminHeaderProps) {
  return (
    <header className="bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        {showBack && (
          <Link href={backHref} className="text-zinc-400 hover:text-zinc-50 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
        )}
        <h1 className="text-xl font-bold">{title}</h1>
      </div>
      <form
        action={async () => {
          "use server";
          await signOut({ redirectTo: "/admin/login" });
        }}
      >
        <button
          type="submit"
          className="flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-50 transition-colors"
        >
          <LogOut className="w-4 h-4" /> Sair
        </button>
      </form>
    </header>
  );
}
