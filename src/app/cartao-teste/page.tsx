"use client";
import { useState } from "react";
import Link from "next/link";
import MultiAd from "@/components/MultiAd";

const BRANDS: Record<string, { prefix: string[]; len: number }> = {
  Visa: { prefix: ["4"], len: 16 },
  Mastercard: { prefix: ["51", "52", "53", "54", "55"], len: 16 },
  "American Express": { prefix: ["34", "37"], len: 15 },
  Elo: { prefix: ["636368", "438935", "504175"], len: 16 },
  Hipercard: { prefix: ["606282"], len: 16 },
};

function luhn(partial: string): string {
  const digits = (partial + "0").split("").map(Number);
  let sum = 0;
  let alt = true;
  for (let i = digits.length - 2; i >= 0; i--) {
    let n = digits[i];
    if (alt) { n *= 2; if (n > 9) n -= 9; }
    sum += n;
    alt = !alt;
  }
  const check = (10 - (sum % 10)) % 10;
  return partial + check;
}

function generateCard(brand: string): { number: string; cvv: string; exp: string; name: string } {
  const b = BRANDS[brand];
  const prefix = b.prefix[Math.floor(Math.random() * b.prefix.length)];
  let partial = prefix;
  while (partial.length < b.len - 1) partial += Math.floor(Math.random() * 10);
  const number = luhn(partial);
  const formatted = number.replace(/(.{4})/g, "$1 ").trim();
  const cvvLen = brand === "American Express" ? 4 : 3;
  let cvv = "";
  for (let i = 0; i < cvvLen; i++) cvv += Math.floor(Math.random() * 10);
  const month = Math.floor(Math.random() * 12) + 1;
  const year = new Date().getFullYear() + Math.floor(Math.random() * 5) + 1;
  const exp = `${String(month).padStart(2, "0")}/${year}`;
  const names = ["JOAO SILVA", "MARIA SANTOS", "PEDRO OLIVEIRA", "ANA COSTA", "CARLOS FERREIRA", "LUCAS SOUZA"];
  const name = names[Math.floor(Math.random() * names.length)];
  return { number: formatted, cvv, exp, name };
}

export default function CartaoTeste() {
  const [brand, setBrand] = useState("Visa");
  const [card, setCard] = useState<ReturnType<typeof generateCard> | null>(null);
  const [copied, setCopied] = useState(false);

  const generate = () => { setCard(generateCard(brand)); setCopied(false); };
  const copy = () => {
    if (!card) return;
    navigator.clipboard.writeText(`${card.number}\n${card.name}\n${card.exp}\nCVV: ${card.cvv}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        name: "Gerador de Cartao de Teste", url: "https://gerador.itbooster.com.br/cartao-teste",
        applicationCategory: "UtilityApplication", operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
      }) }} />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <nav className="text-sm text-gray-500 mb-4">
          <Link href="/" className="hover:text-violet-600">Home</Link> &gt; <span className="text-gray-700">Cartao de Teste</span>
        </nav>
        <h1 className="text-3xl font-bold mb-2">Gerador de Cartao de Credito para Testes</h1>
        <p className="text-gray-500 mb-6">Numeros de cartao validos pelo algoritmo de Luhn. Nao funcionam para compras reais.</p>

        <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4 mb-6 text-center">
          <p className="text-red-700 font-bold text-lg">⚠️ APENAS PARA TESTES DE SOFTWARE</p>
          <p className="text-red-600 text-sm">Estes numeros NAO funcionam para compras. Nao estao vinculados a contas bancarias reais.</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Bandeira</label>
            <select value={brand} onChange={(e) => setBrand(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm">
              {Object.keys(BRANDS).map((b) => <option key={b}>{b}</option>)}
            </select>
          </div>
          <button onClick={generate} className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold py-3 rounded-lg transition-colors">
            Gerar Cartao
          </button>
          {card && (
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 text-white rounded-xl p-6 relative">
              <div className="flex justify-between items-start mb-8">
                <span className="text-xs text-gray-400">TESTE</span>
                <span className="font-bold">{brand}</span>
              </div>
              <p className="font-mono text-xl tracking-wider mb-4">{card.number}</p>
              <div className="flex justify-between text-sm">
                <div><span className="text-gray-400 text-xs block">TITULAR</span>{card.name}</div>
                <div><span className="text-gray-400 text-xs block">VALIDADE</span>{card.exp}</div>
                <div><span className="text-gray-400 text-xs block">CVV</span>{card.cvv}</div>
              </div>
              <button onClick={copy} className="absolute top-2 right-2 text-xs bg-white/20 px-2 py-1 rounded hover:bg-white/30">
                {copied ? "Copiado!" : "Copiar"}
              </button>
            </div>
          )}
        </div>
        <MultiAd />
        <section className="mt-8 text-gray-600 space-y-3">
          <h2 className="text-xl font-bold text-gray-900">O que e o algoritmo de Luhn?</h2>
          <p>O algoritmo de Luhn (ou Modulo 10) e usado por todas as bandeiras de cartao de credito para validar numeros. Ele detecta erros simples de digitacao. Nosso gerador cria numeros que passam nessa validacao, uteis para testar formularios de pagamento em ambientes de sandbox.</p>
          <p>Cada bandeira tem prefixos especificos: Visa comeca com 4, Mastercard com 51-55, Amex com 34 ou 37. O gerador respeita esses padroes para simular cenarios realistas de teste.</p>
          <h3 className="text-lg font-bold text-gray-900 mt-4">Veja tambem</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li><Link href="/gerador-cpf" className="text-violet-600 hover:underline">Gerador de CPF</Link></li>
            <li><Link href="/dados-ficticios" className="text-violet-600 hover:underline">Dados Ficticios Completos</Link></li>
          </ul>
        </section>
      </div>
    </>
  );
}
