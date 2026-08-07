"use client";

import { useState } from "react";
import { sendContactEmail } from "@/app/actions/contact";
import { Send, Loader2 } from "lucide-react";

export function Contact() {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<{ success?: boolean; error?: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPending(true);
    setStatus(null);
    
    const formData = new FormData(e.currentTarget);
    const result = await sendContactEmail(formData);
    
    setStatus(result);
    setPending(false);
    
    if (result.success) {
      (e.target as HTMLFormElement).reset();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6 bg-zinc-900/40 p-8 rounded-2xl border border-zinc-800">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium text-zinc-300">Nome</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            required 
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all"
            placeholder="Seu nome"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-zinc-300">E-mail</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            required 
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all"
            placeholder="seu@email.com"
          />
        </div>
      </div>
      
      <div className="space-y-2">
        <label htmlFor="subject" className="text-sm font-medium text-zinc-300">Assunto</label>
        <input 
          type="text" 
          id="subject" 
          name="subject" 
          required 
          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all"
          placeholder="Qual é o assunto?"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="text-sm font-medium text-zinc-300">Mensagem</label>
        <textarea 
          id="message" 
          name="message" 
          required 
          rows={5}
          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all resize-none"
          placeholder="Como posso te ajudar?"
        />
      </div>

      {status?.error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg text-sm">
          {status.error}
        </div>
      )}

      {status?.success && (
        <div className="p-4 bg-green-500/10 border border-green-500/20 text-green-400 rounded-lg text-sm">
          Mensagem enviada com sucesso! Entrarei em contato em breve.
        </div>
      )}

      <button 
        type="submit" 
        disabled={pending}
        className="w-full flex items-center justify-center gap-2 bg-linear-to-r from-zinc-100 to-white py-3 font-medium text-black transition-all hover:opacity-90 disabled:opacity-50 rounded-lg"
      >
        {pending ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Send className="w-5 h-5" /> Enviar Mensagem</>}
      </button>
    </form>
  );
}
