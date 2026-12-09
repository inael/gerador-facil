import Link from "next/link";
import MultiAd from "@/components/MultiAd";

export default function Sobre() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <nav className="text-sm text-gray-500 mb-4">
        <Link href="/" className="hover:text-violet-600">Home</Link> &gt; <span className="text-gray-700">Sobre</span>
      </nav>
      <h1 className="text-3xl font-bold mb-6">Sobre o GeradorFacil</h1>
      <div className="prose max-w-none text-gray-600 space-y-4">
        <p>O GeradorFacil e uma plataforma gratuita de ferramentas para geracao de dados de teste, desenvolvida por profissionais brasileiros para atender as necessidades de desenvolvedores, testadores, estudantes e profissionais de TI em todo o Brasil.</p>
        <h2 className="text-xl font-bold text-gray-900">Nossa Missao</h2>
        <p>Facilitar o dia a dia de quem trabalha com tecnologia, oferecendo ferramentas rapidas, seguras e 100% gratuitas para geracao de dados ficticios. Todo o processamento acontece no seu navegador, sem enviar dados para servidores externos.</p>
        <h2 className="text-xl font-bold text-gray-900">Ferramentas Disponiveis</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li><Link href="/gerador-cpf" className="text-violet-600 hover:underline">Gerador de CPF</Link> com selecao de estado</li>
          <li><Link href="/gerador-cnpj" className="text-violet-600 hover:underline">Gerador de CNPJ</Link> com verificacao Luhn</li>
          <li><Link href="/dados-ficticios" className="text-violet-600 hover:underline">Dados Ficticios</Link> completos (nome, endereco, telefone)</li>
          <li><Link href="/cartao-teste" className="text-violet-600 hover:underline">Cartao de Teste</Link> para ambientes de pagamento</li>
          <li><Link href="/lorem-ipsum" className="text-violet-600 hover:underline">Lorem Ipsum</Link> em 3 variantes</li>
          <li><Link href="/dados-json" className="text-violet-600 hover:underline">Dados JSON</Link> com schema personalizavel</li>
        </ul>
        <h2 className="text-xl font-bold text-gray-900">Privacidade e Seguranca</h2>
        <p>Todas as ferramentas funcionam inteiramente no navegador do usuario. Nenhum dado gerado e armazenado, transmitido ou compartilhado. Os numeros de CPF e CNPJ gerados sao ficticios e nao correspondem a documentos reais.</p>
        <h2 className="text-xl font-bold text-gray-900">Contato</h2>
        <p>Duvidas ou sugestoes? Entre em contato pelo e-mail <span className="text-violet-600">contato@geradorfacil.com.br</span>.</p>
      </div>
      <MultiAd />
    </div>
  );
}
