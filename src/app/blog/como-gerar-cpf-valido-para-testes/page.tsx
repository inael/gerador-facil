import Link from "next/link";
import MultiAd from "@/components/MultiAd";

export default function ArtigoCpf() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Article",
        headline: "Como Gerar CPF Valido para Testes de Software",
        datePublished: "2026-12-01", author: { "@type": "Organization", name: "GeradorFacil" },
        publisher: { "@type": "Organization", name: "GeradorFacil" },
      }) }} />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <nav className="text-sm text-gray-500 mb-4">
          <Link href="/" className="hover:text-violet-600">Home</Link> &gt; <Link href="/blog" className="hover:text-violet-600">Blog</Link> &gt; <span className="text-gray-700">Gerar CPF para Testes</span>
        </nav>
        <article className="prose max-w-none">
          <time className="text-xs text-gray-400">01/12/2026</time>
          <h1 className="text-3xl font-bold mt-2 mb-4">Como Gerar CPF Valido para Testes de Software</h1>

          <p className="text-gray-600">Se voce e desenvolvedor ou testador de software no Brasil, ja deve ter precisado de um numero de CPF valido para testar formularios, APIs ou sistemas de cadastro. Neste artigo, explicamos como funciona o algoritmo de validacao do CPF e como gerar numeros ficticios que passam na verificacao, de forma segura e legal.</p>

          <h2 className="text-xl font-bold text-gray-900 mt-6">O que e o CPF?</h2>
          <p className="text-gray-600">O Cadastro de Pessoas Fisicas (CPF) e um documento emitido pela Receita Federal que identifica contribuintes brasileiros. Ele possui 11 digitos, sendo os dois ultimos digitos verificadores calculados por um algoritmo matematico especifico. Esse algoritmo e publico e amplamente documentado, o que permite que sistemas de software validem se um numero de CPF e matematicamente consistente.</p>

          <h2 className="text-xl font-bold text-gray-900 mt-6">Como funciona o algoritmo de validacao?</h2>
          <p className="text-gray-600">O CPF utiliza o algoritmo de modulo 11 para calcular seus dois digitos verificadores. O processo funciona assim:</p>
          <ol className="list-decimal pl-5 text-gray-600 space-y-2">
            <li><strong>Primeiro digito verificador:</strong> Multiplique cada um dos 9 primeiros digitos por pesos decrescentes de 10 a 2. Some os resultados, divida por 11 e calcule o resto. Se o resto for menor que 2, o digito e 0; caso contrario, e 11 menos o resto.</li>
            <li><strong>Segundo digito verificador:</strong> Repita o processo incluindo o primeiro digito verificador, com pesos de 11 a 2.</li>
          </ol>
          <p className="text-gray-600">Numeros com todos os digitos iguais (como 111.111.111-11) sao considerados invalidos, mesmo que passem na verificacao matematica.</p>

          <h2 className="text-xl font-bold text-gray-900 mt-6">Por que gerar CPFs ficticios?</h2>
          <p className="text-gray-600">Existem varios cenarios legitimos para a geracao de CPFs ficticios:</p>
          <ul className="list-disc pl-5 text-gray-600 space-y-1">
            <li><strong>Testes automatizados:</strong> Suites de teste precisam de dados validos para verificar se campos de CPF aceitam e validam corretamente os numeros.</li>
            <li><strong>Homologacao de sistemas:</strong> Ambientes de staging precisam de dados realistas que nao exponham informacoes de pessoas reais.</li>
            <li><strong>Prototipagem:</strong> Demonstracoes de software para clientes precisam parecer reais sem usar dados verdadeiros.</li>
            <li><strong>Conformidade com a LGPD:</strong> A Lei Geral de Protecao de Dados proibe o uso de dados pessoais reais sem consentimento, tornando dados ficticios essenciais.</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 mt-6">CPF por estado: o que significam os digitos regionais?</h2>
          <p className="text-gray-600">O nono digito do CPF (antes dos verificadores) indica a regiao fiscal de emissao. Por exemplo: 0 para Rio Grande do Sul, 1 para Distrito Federal/Goias/Mato Grosso/Mato Grosso do Sul/Tocantins, 2 para Amazonas/Para e demais estados do Norte, e assim por diante ate 9 para Parana e Santa Catarina. Nosso <Link href="/gerador-cpf" className="text-violet-600 hover:underline">gerador de CPF</Link> permite selecionar o estado desejado.</p>

          <h2 className="text-xl font-bold text-gray-900 mt-6">Importante: uso legal apenas</h2>
          <p className="text-gray-600">CPFs gerados por ferramentas como o GeradorFacil sao matematicamente validos mas nao correspondem a pessoas reais. Usar um CPF gerado para fraude, falsidade ideologica ou cadastros falsos em servicos reais e crime previsto no Codigo Penal brasileiro (Art. 299). Use exclusivamente para fins de desenvolvimento e teste.</p>

          <h2 className="text-xl font-bold text-gray-900 mt-6">Gere CPFs agora mesmo</h2>
          <p className="text-gray-600">O <Link href="/gerador-cpf" className="text-violet-600 hover:underline">Gerador de CPF do GeradorFacil</Link> permite criar numeros validos instantaneamente, com selecao de estado, formatacao opcional e geracao em lote. Tudo 100% gratuito e processado no seu navegador.</p>
        
        {/* Ferramentas relacionadas */}
        <div className="mt-8 p-6 bg-primary-50 rounded-xl border border-primary-200">
          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">Explore outras ferramentas gratuitas</h3>
          <div className="flex flex-wrap gap-2">
            <a href="https://senha-segura.pages.dev" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-primary-600 hover:underline transition-colors">
              SenhaSegura <span className="text-gray-400">- Gerador de senhas</span>
            </a>
            <a href="https://valida-facil.pages.dev" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-primary-600 hover:underline transition-colors">
              ValidaFacil <span className="text-gray-400">- Validador de documentos</span>
            </a>
            <a href="https://qr-facil-4qf.pages.dev" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-primary-600 hover:underline transition-colors">
              QRFacil <span className="text-gray-400">- Gerador de QR Code</span>
            </a>
          </div>
        </div>
      </article>
        <MultiAd />
        <div className="mt-8 flex gap-4">
          <Link href="/blog/dados-ficticios-lgpd-por-que-usar" className="text-violet-600 hover:underline text-sm">Proximo: Dados Ficticios e LGPD →</Link>
        </div>
      </div>
    </>
  );
}
