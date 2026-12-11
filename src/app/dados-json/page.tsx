"use client";
import { useState } from "react";
import Link from "next/link";
import MultiAd from "@/components/MultiAd";

const NOMES = ["Ana Silva","Carlos Santos","Maria Oliveira","Joao Souza","Fernanda Lima","Pedro Costa","Julia Pereira","Lucas Almeida","Beatriz Rocha","Rafael Martins"];
const CIDADES = ["Sao Paulo","Rio de Janeiro","Belo Horizonte","Curitiba","Porto Alegre","Salvador","Brasilia","Fortaleza","Recife","Manaus"];
const RUAS = ["Rua das Flores","Av. Paulista","Rua XV de Novembro","Av. Brasil","Rua Augusta","Av. Atlantica","Rua da Consolacao","Av. Copacabana","Rua Oscar Freire","Av. Beira Mar"];
const EMPRESAS = ["TechBR","Inovare","DataSoft","CloudBR","NetSolutions","DigitalMind","AppForge","ByteCode","SmartSys","WebPrime"];
const DOMINIOS = ["gmail.com","outlook.com","yahoo.com.br","hotmail.com","empresa.com.br"];

function rand<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }
function randInt(min: number, max: number) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function randCpf() { const d = Array.from({length:9},()=>randInt(0,9)); let s1=0,s2=0; for(let i=0;i<9;i++){s1+=d[i]*(10-i);s2+=d[i]*(11-i);} const r1=s1%11; d.push(r1<2?0:11-r1); s2+=d[9]*2; const r2=s2%11; d.push(r2<2?0:11-r2); return d.join(""); }
function randPhone() { return `(${randInt(11,99)}) 9${randInt(1000,9999)}-${randInt(1000,9999)}`; }
function randEmail(nome: string) { return nome.toLowerCase().replace(/ /g,".").normalize("NFD").replace(/[̀-ͯ]/g,"") + randInt(1,99) + "@" + rand(DOMINIOS); }
function randDate(minY: number, maxY: number) { const y=randInt(minY,maxY),m=randInt(1,12),d=randInt(1,28); return `${y}-${String(m).padStart(2,"0")}-${String(d).padStart(2,"0")}`; }
function randBool() { return Math.random() > 0.5; }
function randUuid() { return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==="x"?r:(r&0x3|0x8)).toString(16);}); }

type Schema = { campo: string; tipo: string }[];

const TEMPLATES: Record<string, Schema> = {
  usuarios: [
    { campo: "id", tipo: "uuid" },
    { campo: "nome", tipo: "nome" },
    { campo: "email", tipo: "email" },
    { campo: "cpf", tipo: "cpf" },
    { campo: "telefone", tipo: "telefone" },
    { campo: "nascimento", tipo: "data_passada" },
    { campo: "ativo", tipo: "booleano" },
  ],
  produtos: [
    { campo: "id", tipo: "inteiro" },
    { campo: "nome", tipo: "texto" },
    { campo: "preco", tipo: "decimal" },
    { campo: "estoque", tipo: "inteiro" },
    { campo: "categoria", tipo: "texto" },
    { campo: "ativo", tipo: "booleano" },
  ],
  enderecos: [
    { campo: "logradouro", tipo: "rua" },
    { campo: "numero", tipo: "inteiro" },
    { campo: "cidade", tipo: "cidade" },
    { campo: "estado", tipo: "texto" },
    { campo: "cep", tipo: "cep" },
  ],
  empresas: [
    { campo: "id", tipo: "uuid" },
    { campo: "razao_social", tipo: "empresa" },
    { campo: "cnpj", tipo: "texto" },
    { campo: "fundacao", tipo: "data_passada" },
    { campo: "funcionarios", tipo: "inteiro" },
    { campo: "ativa", tipo: "booleano" },
  ],
};

const CATEGORIAS = ["Eletronicos","Roupas","Alimentos","Livros","Esportes","Casa","Beleza","Brinquedos"];
const UFS = ["SP","RJ","MG","PR","RS","BA","DF","CE","PE","AM"];

function generateValue(tipo: string, campo: string): string | number | boolean {
  switch (tipo) {
    case "uuid": return randUuid();
    case "nome": return rand(NOMES);
    case "email": return randEmail(rand(NOMES));
    case "cpf": return randCpf();
    case "telefone": return randPhone();
    case "data_passada": return randDate(1970, 2005);
    case "data_futura": return randDate(2025, 2030);
    case "booleano": return randBool();
    case "inteiro": return campo === "numero" ? randInt(1, 999) : campo === "estoque" ? randInt(0, 500) : campo === "funcionarios" ? randInt(1, 5000) : randInt(1, 10000);
    case "decimal": return parseFloat((Math.random() * 1000 + 1).toFixed(2));
    case "texto": return campo === "categoria" ? rand(CATEGORIAS) : campo === "estado" ? rand(UFS) : campo === "cnpj" ? `${randInt(10,99)}.${randInt(100,999)}.${randInt(100,999)}/0001-${randInt(10,99)}` : `Texto ${randInt(1,999)}`;
    case "rua": return rand(RUAS);
    case "cidade": return rand(CIDADES);
    case "cep": return `${randInt(10000,99999)}-${randInt(100,999)}`;
    case "empresa": return rand(EMPRESAS) + " " + ["Ltda","S.A.","ME","EIRELI"][randInt(0,3)];
    default: return `valor_${randInt(1,999)}`;
  }
}

function generateJson(schema: Schema, qty: number): string {
  const items = Array.from({ length: qty }, () => {
    const obj: Record<string, string | number | boolean> = {};
    schema.forEach(({ campo, tipo }) => { obj[campo] = generateValue(tipo, campo); });
    return obj;
  });
  return JSON.stringify(items, null, 2);
}

const TIPOS = ["uuid","nome","email","cpf","telefone","data_passada","data_futura","booleano","inteiro","decimal","texto","rua","cidade","cep","empresa"];

export default function DadosJson() {
  const [template, setTemplate] = useState("usuarios");
  const [schema, setSchema] = useState<Schema>(TEMPLATES.usuarios);
  const [qty, setQty] = useState(5);
  const [result, setResult] = useState("");
  const [copied, setCopied] = useState(false);

  const selectTemplate = (t: string) => { setTemplate(t); setSchema([...TEMPLATES[t]]); setResult(""); };
  const addField = () => setSchema([...schema, { campo: "novo_campo", tipo: "texto" }]);
  const removeField = (i: number) => setSchema(schema.filter((_, idx) => idx !== i));
  const updateField = (i: number, key: "campo" | "tipo", val: string) => { const s = [...schema]; s[i] = { ...s[i], [key]: val }; setSchema(s); };

  const gen = () => { setResult(generateJson(schema, qty)); setCopied(false); };
  const copy = () => { navigator.clipboard.writeText(result); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        name: "Gerador de Dados JSON", url: "https://gerador.itbooster.com.br/dados-json",
        applicationCategory: "UtilityApplication", operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
      }) }} />
      <div className="max-w-3xl mx-auto px-4 py-10">
        <nav className="text-sm text-gray-500 mb-4">
          <Link href="/" className="hover:text-violet-600">Home</Link> &gt; <span className="text-gray-700">Dados JSON</span>
        </nav>
        <h1 className="text-3xl font-bold mb-2">Gerador de Dados JSON Online</h1>
        <p className="text-gray-500 mb-6">Defina o schema e gere arrays JSON com dados ficticios para testes, prototipos e desenvolvimento.</p>
        <div className="bg-white rounded-xl shadow-sm border p-6 space-y-4">
          <div className="flex flex-wrap gap-2 mb-2">
            {Object.keys(TEMPLATES).map((t) => (
              <button key={t} onClick={() => selectTemplate(t)} className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${template === t ? "bg-violet-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold">Campos do Schema</label>
              <button onClick={addField} className="text-xs bg-violet-100 text-violet-700 px-3 py-1 rounded-full hover:bg-violet-200">+ Campo</button>
            </div>
            {schema.map((s, i) => (
              <div key={i} className="flex gap-2 items-center">
                <input value={s.campo} onChange={(e) => updateField(i, "campo", e.target.value)} className="flex-1 border rounded-lg px-3 py-1.5 text-sm" placeholder="nome_campo" />
                <select value={s.tipo} onChange={(e) => updateField(i, "tipo", e.target.value)} className="border rounded-lg px-3 py-1.5 text-sm">
                  {TIPOS.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
                <button onClick={() => removeField(i)} className="text-red-400 hover:text-red-600 text-lg px-1">&times;</button>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <label className="text-sm font-medium">Quantidade:</label>
            <input type="number" min={1} max={100} value={qty} onChange={(e) => setQty(Number(e.target.value))} className="border rounded-lg px-3 py-2 text-sm w-24" />
          </div>
          <button onClick={gen} className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold py-3 rounded-lg transition-colors">
            Gerar JSON
          </button>
          {result && (
            <div className="bg-gray-900 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-400">{qty} registros gerados</span>
                <button onClick={copy} className="text-xs bg-violet-600 text-white px-3 py-1 rounded-full hover:bg-violet-700">
                  {copied ? "Copiado!" : "Copiar JSON"}
                </button>
              </div>
              <pre className="text-sm text-green-400 overflow-x-auto max-h-80 overflow-y-auto font-mono">{result}</pre>
            </div>
          )}
        </div>
        <MultiAd />
        <section className="mt-8 text-gray-600 space-y-3">
          <h2 className="text-xl font-bold text-gray-900">O que e o Gerador de Dados JSON?</h2>
          <p>O Gerador de Dados JSON do GeradorFacil permite criar rapidamente arrays de objetos JSON com dados ficticios realistas. Ideal para desenvolvedores que precisam popular bancos de dados de teste, criar mocks para APIs, prototipar interfaces ou gerar fixtures para testes automatizados.</p>
          <p>Voce pode escolher entre templates prontos (usuarios, produtos, enderecos, empresas) ou personalizar completamente o schema, adicionando e removendo campos e escolhendo entre 15 tipos de dados diferentes, incluindo UUID, CPF, e-mail, telefone, datas e muito mais.</p>
          <h3 className="text-lg font-bold text-gray-900 mt-4">Veja tambem</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li><Link href="/dados-ficticios" className="text-violet-600 hover:underline">Gerador de Dados Ficticios Completos</Link></li>
            <li><Link href="/lorem-ipsum" className="text-violet-600 hover:underline">Gerador de Lorem Ipsum</Link></li>
          </ul>
        </section>
      </div>
    </>
  );
}
