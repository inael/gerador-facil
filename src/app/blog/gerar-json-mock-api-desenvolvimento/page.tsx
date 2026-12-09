import Link from "next/link";
import MultiAd from "@/components/MultiAd";

export default function ArtigoJson() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Article",
        headline: "Como Gerar JSON Mock para APIs em Desenvolvimento",
        datePublished: "2026-11-15", author: { "@type": "Organization", name: "GeradorFacil" },
        publisher: { "@type": "Organization", name: "GeradorFacil" },
      }) }} />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <nav className="text-sm text-gray-500 mb-4">
          <Link href="/" className="hover:text-violet-600">Home</Link> &gt; <Link href="/blog" className="hover:text-violet-600">Blog</Link> &gt; <span className="text-gray-700">JSON Mock para APIs</span>
        </nav>
        <article className="prose max-w-none">
          <time className="text-xs text-gray-400">15/11/2026</time>
          <h1 className="text-3xl font-bold mt-2 mb-4">Como Gerar JSON Mock para APIs em Desenvolvimento</h1>

          <p className="text-gray-600">No desenvolvimento moderno de software, APIs sao a espinha dorsal da comunicacao entre frontend e backend. Mas o que acontece quando o backend ainda nao esta pronto e o frontend precisa avancar? A resposta e mocking: usar dados JSON ficticios que simulam as respostas reais da API. Neste artigo, mostramos como gerar dados JSON mock de forma eficiente.</p>

          <h2 className="text-xl font-bold text-gray-900 mt-6">O que e mocking de API?</h2>
          <p className="text-gray-600">Mocking e a pratica de criar respostas simuladas para APIs que ainda nao existem ou nao estao disponiveis. Um mock server retorna dados ficticios no mesmo formato que a API real retornara, permitindo que o desenvolvimento frontend avance em paralelo com o backend.</p>
          <p className="text-gray-600">Os beneficios incluem:</p>
          <ul className="list-disc pl-5 text-gray-600 space-y-1">
            <li>Desenvolvimento frontend e backend em paralelo</li>
            <li>Testes mais rapidos (sem dependencia de servidores externos)</li>
            <li>Demonstracoes para stakeholders antes da API estar pronta</li>
            <li>Testes de edge cases com dados controlados</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 mt-6">Estrutura de um JSON mock realista</h2>
          <p className="text-gray-600">Um bom JSON mock precisa refletir a estrutura real da API. Isso significa respeitar tipos de dados, formatos, e incluir todos os campos que a interface espera. Um mock de endpoint de usuarios, por exemplo, precisa ter campos como id (UUID ou inteiro), nome, e-mail, CPF e data de nascimento em formatos brasileiros.</p>
          <p className="text-gray-600">O problema de criar esses dados manualmente e que:</p>
          <ul className="list-disc pl-5 text-gray-600 space-y-1">
            <li>E tedioso e propenso a erros</li>
            <li>Dados repetidos (todos com o mesmo nome) nao testam a interface adequadamente</li>
            <li>Formatos podem ficar inconsistentes entre registros</li>
            <li>Escalar para centenas de registros e impraticavel</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 mt-6">Usando o Gerador de Dados JSON</h2>
          <p className="text-gray-600">O <Link href="/dados-json" className="text-violet-600 hover:underline">Gerador de Dados JSON do GeradorFacil</Link> resolve esses problemas. Voce define o schema da sua API (campos e tipos) e gera quantos registros precisar com um clique. A ferramenta oferece:</p>
          <ul className="list-disc pl-5 text-gray-600 space-y-2">
            <li><strong>Templates prontos:</strong> Schemas pre-configurados para usuarios, produtos, enderecos e empresas.</li>
            <li><strong>Schema personalizavel:</strong> Adicione, remova e configure campos livremente.</li>
            <li><strong>15 tipos de dados:</strong> UUID, nome, e-mail, CPF, telefone, datas, booleanos, inteiros, decimais e mais.</li>
            <li><strong>Geracao em lote:</strong> Gere de 1 a 100 registros de uma vez.</li>
            <li><strong>Formato JSON valido:</strong> O resultado e um array JSON pronto para copiar e usar.</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 mt-6">Cenarios de uso pratico</h2>
          <h3 className="text-lg font-bold text-gray-900 mt-4">1. Seed de banco de dados</h3>
          <p className="text-gray-600">Ao configurar um ambiente de desenvolvimento, voce precisa popular o banco com dados iniciais. Gere um JSON com a estrutura das suas tabelas e use um script de seed para inserir os dados.</p>

          <h3 className="text-lg font-bold text-gray-900 mt-4">2. Mock server com json-server</h3>
          <p className="text-gray-600">Ferramentas como json-server transformam um arquivo JSON em uma API REST completa. Gere os dados no GeradorFacil, salve como db.json e rode o json-server. Em segundos, voce tem uma API mock com GET, POST, PUT e DELETE funcionando.</p>

          <h3 className="text-lg font-bold text-gray-900 mt-4">3. Testes automatizados</h3>
          <p className="text-gray-600">Fixtures para testes unitarios e de integracao precisam de dados variados. Use o gerador para criar conjuntos diversos de dados que cubram diferentes cenarios.</p>

          <h3 className="text-lg font-bold text-gray-900 mt-4">4. Storybook e prototipagem</h3>
          <p className="text-gray-600">Componentes no Storybook precisam de dados para renderizar. Um JSON mock com dados realistas torna as stories muito mais uteis para review de design.</p>

          <h2 className="text-xl font-bold text-gray-900 mt-6">Dicas para mocks eficientes</h2>
          <ol className="list-decimal pl-5 text-gray-600 space-y-2">
            <li><strong>Mantenha o schema atualizado:</strong> Quando a API real mudar, atualize o schema do mock.</li>
            <li><strong>Use dados variados:</strong> Nomes longos, campos opcionais vazios, e valores nos limites ajudam a encontrar bugs.</li>
            <li><strong>Documente o contrato:</strong> O schema do mock serve como documentacao viva da API esperada.</li>
            <li><strong>Versione os mocks:</strong> Inclua os arquivos de mock no repositorio para que toda a equipe use os mesmos dados.</li>
          </ol>

          <h2 className="text-xl font-bold text-gray-900 mt-6">Comece agora</h2>
          <p className="text-gray-600">Acesse o <Link href="/dados-json" className="text-violet-600 hover:underline">Gerador de Dados JSON</Link>, escolha um template ou crie seu schema, e gere os dados que sua aplicacao precisa. Gratuito, sem cadastro, processado no seu navegador.</p>
        </article>
        <MultiAd />
        <div className="mt-8">
          <Link href="/blog/cartao-teste-gateway-pagamento" className="text-violet-600 hover:underline text-sm">← Anterior: Cartao de Teste</Link>
        </div>
      </div>
    </>
  );
}
