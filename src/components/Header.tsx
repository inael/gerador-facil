"use client";
import Link from "next/link";
import { useState } from "react";

const tools = [
  { name: "CPF", href: "/gerador-cpf" },
  { name: "CNPJ", href: "/gerador-cnpj" },
  { name: "Dados", href: "/dados-ficticios" },
  { name: "Cartao", href: "/cartao-teste" },
  { name: "Lorem", href: "/lorem-ipsum" },
  { name: "JSON", href: "/dados-json" },
  { name: "Blog", href: "/blog" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 glass-header border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 font-bold text-gray-900 text-lg tracking-tight">
          <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
            </svg>
          </span>
          GeradorFacil
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {tools.map((t) => (
            <Link key={t.href} href={t.href} className="px-3 py-2 rounded-lg text-sm text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors">
              {t.name}
            </Link>
          ))}
          <Link href="/gerador-cpf" className="ml-2 px-4 py-2 rounded-lg text-sm font-medium bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm hover:shadow-md hover:opacity-90 transition-all">
            Gerar Dados
          </Link>
        </nav>
        <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-50" aria-label="Menu">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>
      {open && (
        <nav className="md:hidden border-t border-gray-100 bg-white/95 backdrop-blur-lg px-4 pb-4 pt-2">
          {tools.map((t) => (
            <Link key={t.href} href={t.href} onClick={() => setOpen(false)} className="block py-2.5 text-gray-600 hover:text-gray-900 transition-colors text-sm">
              {t.name}
            </Link>
          ))}
          <Link href="/gerador-cpf" onClick={() => setOpen(false)} className="block mt-2 text-center px-4 py-2.5 rounded-lg text-sm font-medium bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
            Gerar Dados
          </Link>
        </nav>
      )}
    </header>
  );
}
