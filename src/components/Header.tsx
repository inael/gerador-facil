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
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-violet-600 text-lg">
          <span className="text-2xl">⚡</span> GeradorFacil
        </Link>
        <nav className="hidden md:flex gap-4 text-sm">
          {tools.map((t) => (
            <Link key={t.href} href={t.href} className="text-gray-600 hover:text-violet-600 transition-colors">
              {t.name}
            </Link>
          ))}
        </nav>
        <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-gray-600" aria-label="Menu">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>
      {open && (
        <nav className="md:hidden border-t border-gray-100 bg-white px-4 pb-3">
          {tools.map((t) => (
            <Link key={t.href} href={t.href} onClick={() => setOpen(false)} className="block py-2 text-gray-600 hover:text-violet-600">
              {t.name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
