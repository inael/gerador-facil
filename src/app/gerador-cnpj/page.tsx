"use client";
import { useState, useCallback } from "react";
import Link from "next/link";
import MultiAd from "@/components/MultiAd";

function generateCNPJ(formatted: boolean): string {
  const d: number[] = [];
  for (let i = 0; i < 8; i++) d.push(Math.floor(Math.random() * 10));
  d.push(0, 0, 0, 1); // filial 0001
  const w1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  let sum = 0;
  for (let i = 0; i < 12; i++) sum += d[i] * w1[i];
  let r = sum % 11;
  d.push(r < 2 ? 0 : 11 - r);
  const w2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  sum = 0;
  for (let i = 0; i < 13; i++) sum += d[i] * w2[i];
  r = sum % 11;
  d.push(r < 2 ? 0 : 11 - r);
  const cnpj = d.join("");
  return formatted
    ? `${cnpj.slice(0, 2)}.${cnpj.slice(2, 5)}.${cnpj.slice(5, 8)}/${cnpj.slice(8, 12)}-${cnpj.slice(12)}`
    : cnpj;
}

export default function GeradorCNPJ() {
  const [formatted, setFormatted] = useState(true);
  const [results, setResults] = useState<string[]>([]);
  const [qty, setQty] = useState(1);
  const [copied, setCopied] = useState(false);

  const generate = useCallback(() => {
    const r: string[] = [];
    for (let i = 0; i < qty; i++) r.push(generateCNPJ(formatted));
    setResults(r);
    setCopied(false);
  }, [formatted, qty]);

  const copy = () => {
    navigator.clipboard.writeText(results.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        name: "Gerador de CNPJ Online", url: "https://gerador.itbooster.com.br/gerador-cnpj",
        applicationCategory: "UtilityApplication", operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
      }) }} />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <nav className="text-sm text-gray-500 mb-4">
          <Link href="/" className="hover:text-violet-600">Home</Link> &gt; <span className="text-gray-700">Gerador de CNPJ</span>
        </nav>
        <h1 className="text-3xl font-bold mb-2">Gerador de CNPJ Online Gratis</h1>
        <p className="text-gray-500 mb-6">Gere CNPJs validos com digitos verificadores corretos. Apenas para testes.</p>
        <div className="bg-white rounded-xl shadow-sm border p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Quantidade</label>
            <select value={qty} onChange={(e) => setQty(Number(e.target.value))} className="w-full border rounded-lg px-3 py-2 text-sm">
              {[1, 5, 10, 20, 50].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={formatted} onChange={(e) => setFormatted(e.target.checked)} className="rounded" />
            Com formatacao (xx.xxx.xxx/xxxx-xx)
          </label>
          <button onClick={generate} className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold py-3 rounded-lg transition-colors">
            Gerar CNPJ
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
          <strong>Aviso Legal:</strong> CNPJs gerados sao exclusivamente para testes. Nao estao registrados na Receita Federal.
        </div>
        <MultiAd />
        <section className="mt-8 text-gray-600 space-y-3">
          <h2 className="text-xl font-bold text-gray-900">Como funciona o CNPJ?</h2>
          <p>O CNPJ (Cadastro Nacional da Pessoa Juridica) e composto por 14 digitos: 8 digitos da raiz, 4 digitos da filial (0001 para matriz) e 2 digitos verificadores. O algoritmo usa pesos multiplicadores especificos para calcular cada digito verificador.</p>
          <p>Nosso gerador cria CNPJs com digitos verificadores matematicamente corretos, ideais para testar sistemas de cadastro, validadores e fluxos de onboarding em ambientes de desenvolvimento.</p>
          <h3 className="text-lg font-bold text-gray-900 mt-4">Veja tambem</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li><Link href="/gerador-cpf" className="text-violet-600 hover:underline">Gerador de CPF</Link></li>
            <li><Link href="/dados-ficticios" className="text-violet-600 hover:underline">Dados Ficticios</Link></li>
          </ul>
        </section>
      </div>
    </>
  );
}
