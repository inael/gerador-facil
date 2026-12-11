"use client";
import { useState } from "react";
import Link from "next/link";
import MultiAd from "@/components/MultiAd";

const LOREM = "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum".split(" ");
const MUSSUM = "Mussum Ipsum cacilds vidis litsjdings per noitis ndings Mais vale um biddings na madings que dois doctdings no bandings Cevsjdings que chsjdings no cdings e psjdings no pastdings Desjdings non sjdings sjdings sjdings Todo mundo vsjdings dzsjdings Sapsjdings sjdings sjdings sjdings Psjdings sjdings sjdings Sjdings sjdings sjdings finsjdings sjdings sjdings lsjdings Qsjdings sjdings sjdings sjdings sjdings sjdings".split(" ");
const PTBR = "O desenvolvimento de software requer testes constantes com dados realistas para garantir a qualidade do produto final Formularios de cadastro precisam ser validados com informacoes que simulem cenarios reais sem comprometer dados pessoais de usuarios A automacao de testes depende de dados ficticios bem estruturados que reproduzam fielmente os padroes esperados pelo sistema em producao Cada campo do formulario deve aceitar apenas os formatos especificados na documentacao tecnica do projeto".split(" ");

function generate(type: string, unit: string, qty: number): string {
  const words = type === "mussum" ? MUSSUM : type === "ptbr" ? PTBR : LOREM;
  const sentences: string[] = [];
  for (let i = 0; i < qty * (unit === "paragrafos" ? 5 : 1); i++) {
    const len = Math.floor(Math.random() * 10) + 8;
    const s: string[] = [];
    for (let j = 0; j < len; j++) s.push(words[Math.floor(Math.random() * words.length)]);
    s[0] = s[0].charAt(0).toUpperCase() + s[0].slice(1);
    sentences.push(s.join(" ") + ".");
  }
  if (unit === "palavras") {
    const w: string[] = [];
    for (let i = 0; i < qty; i++) w.push(words[Math.floor(Math.random() * words.length)]);
    return w.join(" ");
  }
  if (unit === "paragrafos") {
    const paras: string[] = [];
    for (let i = 0; i < qty; i++) {
      paras.push(sentences.slice(i * 5, (i + 1) * 5).join(" "));
    }
    return paras.join("\n\n");
  }
  return sentences.slice(0, qty).join(" ");
}

export default function LoremIpsum() {
  const [type, setType] = useState("lorem");
  const [unit, setUnit] = useState("paragrafos");
  const [qty, setQty] = useState(3);
  const [result, setResult] = useState("");
  const [copied, setCopied] = useState(false);

  const gen = () => { setResult(generate(type, unit, qty)); setCopied(false); };
  const copy = () => { navigator.clipboard.writeText(result); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        name: "Gerador de Lorem Ipsum", url: "https://gerador.itbooster.com.br/lorem-ipsum",
        applicationCategory: "UtilityApplication", operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
      }) }} />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <nav className="text-sm text-gray-500 mb-4">
          <Link href="/" className="hover:text-violet-600">Home</Link> &gt; <span className="text-gray-700">Lorem Ipsum</span>
        </nav>
        <h1 className="text-3xl font-bold mb-2">Gerador de Lorem Ipsum Online</h1>
        <p className="text-gray-500 mb-6">Gere texto placeholder em Lorem Ipsum, Mussum Ipsum ou portugues brasileiro.</p>
        <div className="bg-white rounded-xl shadow-sm border p-6 space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Tipo</label>
              <select value={type} onChange={(e) => setType(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm">
                <option value="lorem">Lorem Ipsum</option>
                <option value="mussum">Mussum Ipsum</option>
                <option value="ptbr">Portugues BR</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Unidade</label>
              <select value={unit} onChange={(e) => setUnit(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm">
                <option value="paragrafos">Paragrafos</option>
                <option value="frases">Frases</option>
                <option value="palavras">Palavras</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Qtd</label>
              <input type="number" min={1} max={100} value={qty} onChange={(e) => setQty(Number(e.target.value))} className="w-full border rounded-lg px-3 py-2 text-sm" />
            </div>
          </div>
          <button onClick={gen} className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold py-3 rounded-lg transition-colors">
            Gerar Texto
          </button>
          {result && (
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">{result.split(" ").length} palavras</span>
                <button onClick={copy} className="text-xs bg-violet-100 text-violet-700 px-3 py-1 rounded-full hover:bg-violet-200">
                  {copied ? "Copiado!" : "Copiar"}
                </button>
              </div>
              <div className="text-sm text-gray-600 whitespace-pre-line max-h-64 overflow-y-auto">{result}</div>
            </div>
          )}
        </div>
        <MultiAd />
        <section className="mt-8 text-gray-600 space-y-3">
          <h2 className="text-xl font-bold text-gray-900">O que e Lorem Ipsum?</h2>
          <p>Lorem Ipsum e um texto placeholder usado na industria grafica e de web design desde o seculo XVI. Ele simula a aparencia de texto real sem distrair com conteudo significativo, permitindo que designers e desenvolvedores foquem no layout e na tipografia.</p>
          <p>Nosso gerador oferece tres variantes: o Lorem Ipsum classico em latim, o Mussum Ipsum (versao humoristica brasileira inspirada no personagem Mussum), e texto em portugues brasileiro para prototipagem de interfaces em PT-BR.</p>
          <h3 className="text-lg font-bold text-gray-900 mt-4">Veja tambem</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li><Link href="/dados-json" className="text-violet-600 hover:underline">Gerador de Dados JSON</Link></li>
            <li><Link href="/dados-ficticios" className="text-violet-600 hover:underline">Dados Ficticios Completos</Link></li>
          </ul>
        </section>
      </div>
    </>
  );
}
