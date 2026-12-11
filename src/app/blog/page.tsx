import Link from "next/link";
import MultiAd from "@/components/MultiAd";

const posts = [
  { slug: "como-gerar-cpf-valido-para-testes", title: "Como Gerar CPF Valido para Testes de Software", desc: "Entenda o algoritmo de validacao do CPF e como gerar numeros ficticios validos para testes.", date: "2026-12-01" },
  { slug: "dados-ficticios-lgpd-por-que-usar", title: "Dados Ficticios e LGPD: Por Que Usar em Testes", desc: "Saiba por que usar dados ficticios e fundamental para compliance com a LGPD no desenvolvimento.", date: "2026-11-28" },
  { slug: "lorem-ipsum-historia-e-alternativas", title: "Lorem Ipsum: Historia e Alternativas em Portugues", desc: "A origem do texto placeholder mais usado do mundo e opcoes em portugues brasileiro.", date: "2026-11-25" },
  { slug: "cartao-teste-gateway-pagamento", title: "Cartao de Teste para Gateway de Pagamento: Guia Completo", desc: "Como usar numeros de cartao de teste em ambientes de homologacao de pagamento.", date: "2026-11-20" },
  { slug: "gerar-json-mock-api-desenvolvimento", title: "Como Gerar JSON Mock para APIs em Desenvolvimento", desc: "Aprenda a criar dados JSON ficticios para mockar APIs e acelerar o desenvolvimento.", date: "2026-11-15" },
];

export default function Blog() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Blog",
        name: "Blog GeradorFacil", url: "https://gerador.itbooster.com.br/blog",
        description: "Artigos sobre geracao de dados de teste, privacidade e desenvolvimento de software.",
      }) }} />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <nav className="text-sm text-gray-500 mb-4">
          <Link href="/" className="hover:text-violet-600">Home</Link> &gt; <span className="text-gray-700">Blog</span>
        </nav>
        <h1 className="text-3xl font-bold mb-2">Blog GeradorFacil</h1>
        <p className="text-gray-500 mb-8">Artigos sobre geracao de dados, testes de software, privacidade e desenvolvimento.</p>
        <div className="space-y-6">
          {posts.map((p) => (
            <article key={p.slug} className="bg-white rounded-xl shadow-sm border p-6 hover:shadow-md transition-shadow">
              <time className="text-xs text-gray-400">{new Date(p.date).toLocaleDateString("pt-BR")}</time>
              <h2 className="text-xl font-bold mt-1 mb-2">
                <Link href={`/blog/${p.slug}`} className="hover:text-violet-600 transition-colors">{p.title}</Link>
              </h2>
              <p className="text-gray-500 text-sm">{p.desc}</p>
              <Link href={`/blog/${p.slug}`} className="text-violet-600 text-sm font-medium hover:underline mt-2 inline-block">Ler artigo →</Link>
            </article>
          ))}
        </div>
        <MultiAd />
      </div>
    </>
  );
}
