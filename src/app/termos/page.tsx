import Link from "next/link";

export default function Termos() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <nav className="text-sm text-gray-500 mb-4">
        <Link href="/" className="hover:text-violet-600">Home</Link> &gt; <span className="text-gray-700">Termos de Uso</span>
      </nav>
      <h1 className="text-3xl font-bold mb-6">Termos de Uso</h1>
      <div className="prose max-w-none text-gray-600 space-y-4 text-sm">
        <p><strong>Ultima atualizacao:</strong> Dezembro de 2026</p>
        <h2 className="text-lg font-bold text-gray-900">1. Aceitacao dos Termos</h2>
        <p>Ao acessar e utilizar o GeradorFacil, voce concorda com estes termos de uso. Caso nao concorde, nao utilize o site.</p>
        <h2 className="text-lg font-bold text-gray-900">2. Descricao do Servico</h2>
        <p>O GeradorFacil oferece ferramentas gratuitas para geracao de dados ficticios destinados exclusivamente a testes de software, prototipagem, desenvolvimento e fins educacionais.</p>
        <h2 className="text-lg font-bold text-gray-900">3. Uso Permitido</h2>
        <p>Os dados gerados podem ser usados para:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Testes de software e QA</li>
          <li>Prototipagem de interfaces</li>
          <li>Desenvolvimento e homologacao</li>
          <li>Estudos e fins educacionais</li>
          <li>Popular bancos de dados de teste</li>
        </ul>
        <h2 className="text-lg font-bold text-gray-900">4. Uso Proibido</h2>
        <p>E expressamente proibido utilizar os dados gerados para:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Fraude, falsificacao ou qualquer atividade ilegal</li>
          <li>Cadastros falsos em servicos reais</li>
          <li>Falsidade ideologica</li>
          <li>Qualquer pratica que viole a legislacao brasileira</li>
        </ul>
        <h2 className="text-lg font-bold text-gray-900">5. Dados Ficticios</h2>
        <p>Todos os numeros de CPF, CNPJ e demais dados gerados sao ficticios. Embora sigam os algoritmos de validacao oficiais, nao correspondem a documentos reais e nao devem ser utilizados como tal.</p>
        <h2 className="text-lg font-bold text-gray-900">6. Limitacao de Responsabilidade</h2>
        <p>O GeradorFacil nao se responsabiliza pelo uso indevido dos dados gerados. O usuario e integralmente responsavel pela utilizacao das ferramentas e dados obtidos.</p>
        <h2 className="text-lg font-bold text-gray-900">7. Propriedade Intelectual</h2>
        <p>Todo o conteudo do site, incluindo codigo-fonte, design e textos, e protegido por direitos autorais. E proibida a reproducao sem autorizacao.</p>
        <h2 className="text-lg font-bold text-gray-900">8. Contato</h2>
        <p>Duvidas: <span className="text-violet-600">contato@geradorfacil.com.br</span></p>
      </div>
    </div>
  );
}
