import Link from "next/link";

export default function Privacidade() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <nav className="text-sm text-gray-500 mb-4">
        <Link href="/" className="hover:text-violet-600">Home</Link> &gt; <span className="text-gray-700">Privacidade</span>
      </nav>
      <h1 className="text-3xl font-bold mb-6">Politica de Privacidade</h1>
      <div className="prose max-w-none text-gray-600 space-y-4 text-sm">
        <p><strong>Ultima atualizacao:</strong> Dezembro de 2026</p>
        <h2 className="text-lg font-bold text-gray-900">1. Informacoes que Coletamos</h2>
        <p>O GeradorFacil nao coleta dados pessoais dos usuarios. Todas as ferramentas de geracao de dados funcionam inteiramente no navegador (client-side), sem envio de informacoes para nossos servidores.</p>
        <h2 className="text-lg font-bold text-gray-900">2. Cookies e Tecnologias</h2>
        <p>Utilizamos cookies de terceiros exclusivamente para fins de publicidade (Google AdSense) e analise de trafego (Google Analytics). Voce pode desativar cookies nas configuracoes do seu navegador.</p>
        <h2 className="text-lg font-bold text-gray-900">3. Google AdSense</h2>
        <p>Exibimos anuncios fornecidos pelo Google AdSense, que pode utilizar cookies para personalizar anuncios com base em suas visitas a este e outros sites. Voce pode desativar anuncios personalizados em <span className="text-violet-600">ads.google.com/settings</span>.</p>
        <h2 className="text-lg font-bold text-gray-900">4. Dados Gerados</h2>
        <p>Os dados gerados pelas nossas ferramentas (CPF, CNPJ, nomes, enderecos, etc.) sao completamente ficticios, criados por algoritmos matematicos no seu navegador. Nenhum dado gerado e armazenado, transmitido ou associado a voce.</p>
        <h2 className="text-lg font-bold text-gray-900">5. Seguranca</h2>
        <p>Como nao coletamos dados pessoais, nao ha dados a serem protegidos em nossos servidores. Todo processamento ocorre localmente no seu dispositivo.</p>
        <h2 className="text-lg font-bold text-gray-900">6. LGPD</h2>
        <p>Em conformidade com a Lei Geral de Protecao de Dados (Lei 13.709/2018), informamos que nao realizamos tratamento de dados pessoais. Caso tenha duvidas, entre em contato pelo e-mail <span className="text-violet-600">contato@geradorfacil.com.br</span>.</p>
        <h2 className="text-lg font-bold text-gray-900">7. Alteracoes</h2>
        <p>Esta politica pode ser atualizada periodicamente. Recomendamos consultar esta pagina regularmente.</p>
      </div>
    </div>
  );
}
