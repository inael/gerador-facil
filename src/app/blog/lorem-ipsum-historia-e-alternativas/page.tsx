import Link from "next/link";
import MultiAd from "@/components/MultiAd";

export default function ArtigoLorem() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Article",
        headline: "Lorem Ipsum: Historia e Alternativas em Portugues",
        datePublished: "2026-11-25", author: { "@type": "Organization", name: "GeradorFacil" },
        publisher: { "@type": "Organization", name: "GeradorFacil" },
      }) }} />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <nav className="text-sm text-gray-500 mb-4">
          <Link href="/" className="hover:text-violet-600">Home</Link> &gt; <Link href="/blog" className="hover:text-violet-600">Blog</Link> &gt; <span className="text-gray-700">Lorem Ipsum</span>
        </nav>
        <article className="prose max-w-none">
          <time className="text-xs text-gray-400">25/11/2026</time>
          <h1 className="text-3xl font-bold mt-2 mb-4">Lorem Ipsum: Historia e Alternativas em Portugues</h1>

          <p className="text-gray-600">Se voce ja trabalhou com design grafico, web design ou prototipagem de interfaces, certamente encontrou o famoso texto que comeca com &ldquo;Lorem ipsum dolor sit amet...&rdquo;. Mas de onde vem esse texto? E existem alternativas melhores para projetos em portugues? Neste artigo, exploramos a historia do Lorem Ipsum e apresentamos opcoes mais adequadas para o mercado brasileiro.</p>

          <h2 className="text-xl font-bold text-gray-900 mt-6">A origem do Lorem Ipsum</h2>
          <p className="text-gray-600">Ao contrario do que muitos pensam, o Lorem Ipsum nao e simplesmente um amontoado de palavras aleatorias em latim. Ele se origina de uma obra de Cicero escrita em 45 a.C., intitulada &ldquo;De Finibus Bonorum et Malorum&rdquo; (Sobre os Limites do Bem e do Mal). O trecho original discute a teoria do prazer e da dor.</p>
          <p className="text-gray-600">O texto foi descoberto na decada de 1960 pelo tipografo Richard McClintock, que percebeu que a palavra &ldquo;consectetur&rdquo; era incomum o suficiente para ser rastreada ate a obra de Cicero. Porem, ha evidencias de que o texto ja era usado como placeholder desde o seculo XVI, quando impressores o utilizavam em provas de impressao.</p>

          <h2 className="text-xl font-bold text-gray-900 mt-6">Por que usar texto placeholder?</h2>
          <p className="text-gray-600">Texto placeholder serve a um proposito fundamental no design: permitir que a atencao se concentre no layout visual (tipografia, espacamento, cores, hierarquia) sem que o conteudo textual distraia o observador. Quando um cliente le um texto real em um prototipo, tende a focar no conteudo em vez de avaliar o design.</p>
          <p className="text-gray-600">O Lorem Ipsum funciona porque parece texto real a distancia (tem distribuicao de comprimento de palavras e frases similar ao ingles e ao portugues), mas nao faz sentido quando lido, evitando distracao.</p>

          <h2 className="text-xl font-bold text-gray-900 mt-6">Alternativas ao Lorem Ipsum em portugues</h2>
          <p className="text-gray-600">Para projetos voltados ao publico brasileiro, existem alternativas mais interessantes:</p>

          <h3 className="text-lg font-bold text-gray-900 mt-4">Mussum Ipsum</h3>
          <p className="text-gray-600">Inspirado no personagem Mussum dos Trapalhoes, o Mussum Ipsum e uma variante humoristica brasileira que mistura palavras em portugues com os bordoes caracteristicos do personagem. E popular entre desenvolvedores brasileiros e adiciona um toque de humor aos prototipos.</p>

          <h3 className="text-lg font-bold text-gray-900 mt-4">Texto em Portugues BR</h3>
          <p className="text-gray-600">Para projetos que precisam de texto placeholder mais realista, usar texto aleatorio em portugues brasileiro e a melhor opcao. Ele permite avaliar como a tipografia e o layout se comportam com caracteres especificos do portugues (acentos, cedilha, til) e com o comprimento medio de palavras do idioma.</p>

          <h2 className="text-xl font-bold text-gray-900 mt-6">Quando usar cada tipo</h2>
          <ul className="list-disc pl-5 text-gray-600 space-y-2">
            <li><strong>Lorem Ipsum classico:</strong> Projetos internacionais, wireframes iniciais, quando o cliente ja conhece o conceito.</li>
            <li><strong>Mussum Ipsum:</strong> Projetos internos, apresentacoes descontraidas, prototipagem rapida entre a equipe.</li>
            <li><strong>Portugues BR:</strong> Projetos finais voltados ao publico brasileiro, testes de tipografia com caracteres PT-BR, validacao de comprimento de texto em interfaces.</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 mt-6">Gere texto placeholder agora</h2>
          <p className="text-gray-600">O <Link href="/lorem-ipsum" className="text-violet-600 hover:underline">Gerador de Lorem Ipsum do GeradorFacil</Link> oferece as tres variantes em um so lugar: Lorem Ipsum classico, Mussum Ipsum e texto em portugues brasileiro. Voce pode escolher entre paragrafos, frases ou palavras, e copiar o resultado com um clique. Tudo gratuito e sem cadastro.</p>
        </article>
        <MultiAd />
        <div className="mt-8 flex justify-between">
          <Link href="/blog/dados-ficticios-lgpd-por-que-usar" className="text-violet-600 hover:underline text-sm">← Anterior: LGPD</Link>
          <Link href="/blog/cartao-teste-gateway-pagamento" className="text-violet-600 hover:underline text-sm">Proximo: Cartao de Teste →</Link>
        </div>
      </div>
    </>
  );
}
