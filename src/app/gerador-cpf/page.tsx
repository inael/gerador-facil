"use client";
import { useState, useCallback } from "react";
import Link from "next/link";
import MultiAd from "@/components/MultiAd";

const STATES: Record<string, number[]> = {
  "Qualquer": [],
  "SP": [8], "MG": [6], "RJ/ES": [7], "PR/SC": [9],
  "RS": [0], "DF/GO/MT/MS/TO": [1], "AC/AM/AP/PA/RO/RR": [2],
  "CE/MA/PI": [3], "AL/PB/PE/RN": [4], "BA/SE": [5],
};

function generateCPF(state: string, formatted: boolean): string {
  const digits: number[] = [];
  for (let i = 0; i < 8; i++) digits.push(Math.floor(Math.random() * 10));
  const stateDigits = STATES[state];
  digits.push(stateDigits.length ? stateDigits[Math.floor(Math.random() * stateDigits.length)] : Math.floor(Math.random() * 10));
  let sum = 0;
  for (let i = 0; i < 9; i++) sum += digits[i] * (10 - i);
  let d1 = 11 - (sum % 11);
  if (d1 >= 10) d1 = 0;
  digits.push(d1);
  sum = 0;
  for (let i = 0; i < 10; i++) sum += digits[i] * (11 - i);
  let d2 = 11 - (sum % 11);
  if (d2 >= 10) d2 = 0;
  digits.push(d2);
  const cpf = digits.join("");
  return formatted ? `${cpf.slice(0, 3)}.${cpf.slice(3, 6)}.${cpf.slice(6, 9)}-${cpf.slice(9)}` : cpf;
}

export default function GeradorCPF() {
  const [state, setState] = useState("Qualquer");
  const [formatted, setFormatted] = useState(true);
  const [results, setResults] = useState<string[]>([]);
  const [qty, setQty] = useState(1);
  const [copied, setCopied] = useState(false);

  const generate = useCallback(() => {
    const r: string[] = [];
    for (let i = 0; i < qty; i++) r.push(generateCPF(state, formatted));
    setResults(r);
    setCopied(false);
  }, [state, formatted, qty]);

  const copy = () => {
    navigator.clipboard.writeText(results.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        name: "Gerador de CPF Online", url: "https://gerador.itbooster.com.br/gerador-cpf",
        applicationCategory: "UtilityApplication", operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
      }) }} />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <nav className="text-sm text-gray-500 mb-4">
          <Link href="/" className="hover:text-violet-600">Home</Link> &gt; <span className="text-gray-700">Gerador de CPF</span>
        </nav>
        <h1 className="text-3xl font-bold mb-2">Gerador de CPF Online Gratis</h1>
        <p className="text-gray-500 mb-6">Gere CPFs validos com digitos verificadores corretos. Apenas para testes de software.</p>

        <div className="bg-white rounded-xl shadow-sm border p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Estado</label>
              <select value={state} onChange={(e) => setState(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm">
                {Object.keys(STATES).map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Quantidade</label>
              <select value={qty} onChange={(e) => setQty(Number(e.target.value))} className="w-full border rounded-lg px-3 py-2 text-sm">
                {[1, 5, 10, 20, 50].map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={formatted} onChange={(e) => setFormatted(e.target.checked)} className="rounded" />
            Com formatacao (xxx.xxx.xxx-xx)
          </label>
          <button onClick={generate} className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold py-3 rounded-lg transition-colors">
            Gerar CPF
          </button>
          {results.length > 0 && (
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Resultado</span>
                <button onClick={copy} className="text-xs bg-violet-100 text-violet-700 px-3 py-1 rounded-full hover:bg-violet-200">
                  {copied ? "Copiado!" : "Copiar"}
                </button>
              </div>
              <div className="font-mono text-lg space-y-1">
                {results.map((r, i) => <div key={i} className="bg-white px-3 py-2 rounded border">{r}</div>)}
              </div>
            </div>
          )}
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mt-4 text-sm text-amber-800">
          <strong>Aviso Legal:</strong> Os CPFs gerados sao exclusivamente para testes de software. Nao pertencem a pessoas reais. O uso para fraude e crime previsto no Codigo Penal.
        </div>

        <MultiAd />

        <section className="mt-8 text-gray-600 space-y-3">
          <h2 className="text-xl font-bold text-gray-900">Como funciona o gerador de CPF?</h2>
          <p>O CPF (Cadastro de Pessoas Fisicas) e composto por 11 digitos, sendo os dois ultimos digitos verificadores calculados a partir dos 9 primeiros usando um algoritmo da Receita Federal. Nosso gerador cria numeros que passam nessa validacao, uteis para testar formularios, sistemas de cadastro e validadores em ambientes de desenvolvimento.</p>
          <p>O nono digito do CPF indica a regiao fiscal de emissao. Ao selecionar um estado, o gerador usa o digito correspondente, permitindo testar cenarios especificos de validacao regional.</p>
          <p>Nenhum dos CPFs gerados pertence a uma pessoa real. Eles sao criados aleatoriamente com digitos verificadores validos, mas nao constam em nenhum cadastro oficial.</p>
          <h3 className="text-lg font-bold text-gray-900 mt-4">Veja tambem</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li><Link href="/gerador-cnpj" className="text-violet-600 hover:underline">Gerador de CNPJ</Link></li>
            <li><Link href="/dados-ficticios" className="text-violet-600 hover:underline">Gerador de Dados Ficticios</Link></li>
            <li><Link href="/cartao-teste" className="text-violet-600 hover:underline">Gerador de Cartao de Teste</Link></li>
          </ul>
        </section>
      </div>
    </>
  );
}
