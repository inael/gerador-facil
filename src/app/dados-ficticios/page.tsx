"use client";
import { useState } from "react";
import Link from "next/link";
import MultiAd from "@/components/MultiAd";

const NOMES_M = ["Lucas", "Pedro", "Gabriel", "Rafael", "Matheus", "Bruno", "Carlos", "Daniel", "Felipe", "Gustavo", "Henrique", "Igor", "Joao", "Leonardo", "Marcos", "Nicolas", "Otavio", "Paulo", "Ricardo", "Thiago"];
const NOMES_F = ["Ana", "Beatriz", "Camila", "Diana", "Elena", "Fernanda", "Gabriela", "Helena", "Isabela", "Julia", "Karla", "Larissa", "Maria", "Natalia", "Patricia", "Raquel", "Sandra", "Tatiana", "Vanessa", "Yasmin"];
const SOBRENOMES = ["Silva", "Santos", "Oliveira", "Souza", "Rodrigues", "Ferreira", "Almeida", "Pereira", "Lima", "Gomes", "Costa", "Ribeiro", "Martins", "Carvalho", "Araujo", "Melo", "Barbosa", "Cardoso", "Nascimento", "Moreira"];
const CIDADES = ["Sao Paulo", "Rio de Janeiro", "Belo Horizonte", "Salvador", "Brasilia", "Curitiba", "Fortaleza", "Recife", "Porto Alegre", "Manaus", "Goiania", "Campinas", "Florianopolis", "Vitoria", "Natal"];
const RUAS = ["Rua das Flores", "Av. Brasil", "Rua Sao Paulo", "Av. Paulista", "Rua XV de Novembro", "Rua da Liberdade", "Av. Atlantica", "Rua dos Pinheiros", "Rua Augusta", "Av. Presidente Vargas"];

function rand(arr: string[]) { return arr[Math.floor(Math.random() * arr.length)]; }
function randNum(min: number, max: number) { return Math.floor(Math.random() * (max - min + 1)) + min; }

function genCPF(): string {
  const d: number[] = [];
  for (let i = 0; i < 9; i++) d.push(Math.floor(Math.random() * 10));
  let s = 0; for (let i = 0; i < 9; i++) s += d[i] * (10 - i);
  let v = 11 - (s % 11); d.push(v >= 10 ? 0 : v);
  s = 0; for (let i = 0; i < 10; i++) s += d[i] * (11 - i);
  v = 11 - (s % 11); d.push(v >= 10 ? 0 : v);
  const c = d.join("");
  return `${c.slice(0,3)}.${c.slice(3,6)}.${c.slice(6,9)}-${c.slice(9)}`;
}

function genRG(): string {
  let rg = "";
  for (let i = 0; i < 9; i++) rg += Math.floor(Math.random() * 10);
  return `${rg.slice(0,2)}.${rg.slice(2,5)}.${rg.slice(5,8)}-${rg.slice(8)}`;
}

function genPerson() {
  const isMale = Math.random() > 0.5;
  const nome = rand(isMale ? NOMES_M : NOMES_F);
  const sobrenome = `${rand(SOBRENOMES)} ${rand(SOBRENOMES)}`;
  const year = randNum(1960, 2005);
  const month = randNum(1, 12);
  const day = randNum(1, 28);
  const cidade = rand(CIDADES);
  const cep = `${randNum(10, 99)}${randNum(100, 999)}-${randNum(100, 999)}`;
  const ddd = randNum(11, 99);
  const tel = `(${ddd}) 9${randNum(1000, 9999)}-${randNum(1000, 9999)}`;
  const email = `${nome.toLowerCase()}.${SOBRENOMES[randNum(0, SOBRENOMES.length - 1)].toLowerCase()}${randNum(10, 99)}@email.com`;

  return {
    nome: `${nome} ${sobrenome}`,
    sexo: isMale ? "Masculino" : "Feminino",
    cpf: genCPF(),
    rg: genRG(),
    nascimento: `${String(day).padStart(2, "0")}/${String(month).padStart(2, "0")}/${year}`,
    idade: new Date().getFullYear() - year,
    endereco: `${rand(RUAS)}, ${randNum(1, 2000)} - ${cidade}`,
    cep,
    telefone: tel,
    email,
  };
}

export default function DadosFicticios() {
  const [person, setPerson] = useState<ReturnType<typeof genPerson> | null>(null);
  const [copied, setCopied] = useState(false);

  const generate = () => { setPerson(genPerson()); setCopied(false); };
  const copy = () => {
    if (!person) return;
    const text = Object.entries(person).map(([k, v]) => `${k}: ${v}`).join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        name: "Gerador de Dados Ficticios", url: "https://gerador.itbooster.com.br/dados-ficticios",
        applicationCategory: "UtilityApplication", operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
      }) }} />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <nav className="text-sm text-gray-500 mb-4">
          <Link href="/" className="hover:text-violet-600">Home</Link> &gt; <span className="text-gray-700">Dados Ficticios</span>
        </nav>
        <h1 className="text-3xl font-bold mb-2">Gerador de Dados Ficticios Online</h1>
        <p className="text-gray-500 mb-6">Gere uma pessoa completa ficticia com nome, CPF, RG, endereco, telefone e email.</p>
        <div className="bg-white rounded-xl shadow-sm border p-6 space-y-4">
          <button onClick={generate} className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold py-3 rounded-lg transition-colors">
            Gerar Pessoa Ficticia
          </button>
          {person && (
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-medium">Dados Gerados</span>
                <button onClick={copy} className="text-xs bg-violet-100 text-violet-700 px-3 py-1 rounded-full hover:bg-violet-200">
                  {copied ? "Copiado!" : "Copiar tudo"}
                </button>
              </div>
              <div className="space-y-2 text-sm">
                {Object.entries(person).map(([key, val]) => (
                  <div key={key} className="flex justify-between bg-white px-3 py-2 rounded border">
                    <span className="text-gray-500 capitalize">{key}</span>
                    <span className="font-mono font-medium">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mt-4 text-sm text-amber-800">
          <strong>Aviso:</strong> Dados completamente ficticios. Nao correspondem a pessoas reais. Uso exclusivo para testes.
        </div>
        <MultiAd />
        <section className="mt-8 text-gray-600 space-y-3">
          <h2 className="text-xl font-bold text-gray-900">Para que servem dados ficticios?</h2>
          <p>Dados ficticios sao essenciais no desenvolvimento de software. Testar formularios de cadastro, fluxos de onboarding e validacoes de campos requer dados que passem nas validacoes sem usar informacoes de pessoas reais. Nosso gerador cria perfis completos com dados brasileiros realistas.</p>
          <p>Cada pessoa gerada inclui nome, CPF valido, RG, data de nascimento, endereco, CEP, telefone celular e email. Todos os dados sao criados aleatoriamente no navegador e nao sao armazenados.</p>
          <h3 className="text-lg font-bold text-gray-900 mt-4">Veja tambem</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li><Link href="/gerador-cpf" className="text-violet-600 hover:underline">Gerador de CPF</Link></li>
            <li><Link href="/dados-json" className="text-violet-600 hover:underline">Gerador de Dados JSON</Link></li>
          </ul>
        </section>
      </div>
    </>
  );
}
