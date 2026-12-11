import Link from "next/link";

const siteLinks = [
  { name: 'CalculaFacil', url: 'https://calcula.itbooster.com.br' },
  { name: 'PDFRapido', url: 'https://pdf.itbooster.com.br' },
  { name: 'SaudeFacil', url: 'https://saude.itbooster.com.br' },
  { name: 'QRFacil', url: 'https://qr.itbooster.com.br' },
  { name: 'SenhaSegura', url: 'https://senha.itbooster.com.br' },
  { name: 'ConverteFacil', url: 'https://converte.itbooster.com.br' },
  { name: 'TextoFacil', url: 'https://texto.itbooster.com.br' },
  { name: 'DataFacil', url: 'https://data.itbooster.com.br' },
  { name: 'ValidaFacil', url: 'https://valida.itbooster.com.br' },
  { name: 'CoresFacil', url: 'https://cores.itbooster.com.br' },
  { name: 'JogosFacil', url: 'https://jogos.itbooster.com.br' },
  { name: 'DescontoFacil', url: 'https://desconto.itbooster.com.br' },
  { name: 'MapaFacil', url: 'https://mapa.itbooster.com.br' },
  { name: 'TimerFacil', url: 'https://timer.itbooster.com.br' },
  { name: 'AudioFacil', url: 'https://audio.itbooster.com.br' },
  { name: 'CurriculoFacil', url: 'https://curriculo.itbooster.com.br' },
  { name: 'SorteioFacil', url: 'https://sorteio.itbooster.com.br' },
  { name: 'NotaFacil', url: 'https://nota.itbooster.com.br' },
  { name: 'ImagemFacil', url: 'https://imagem.itbooster.com.br' },
  { name: 'LegendaFacil', url: 'https://legenda-facil-kp2vwf7lg-inaels-projects-f2dcb9b7.vercel.app' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-bold mb-3">GeradorFacil</h3>
            <p className="text-sm">Ferramentas online gratuitas para gerar dados de teste. 100% no navegador, sem envio de dados.</p>
          </div>
          <div>
            <h3 className="text-white font-bold mb-3">Ferramentas</h3>
            <ul className="space-y-1 text-sm">
              <li><Link href="/gerador-cpf" className="hover:text-white transition-colors">Gerador de CPF</Link></li>
              <li><Link href="/gerador-cnpj" className="hover:text-white transition-colors">Gerador de CNPJ</Link></li>
              <li><Link href="/dados-ficticios" className="hover:text-white transition-colors">Dados Ficticios</Link></li>
              <li><Link href="/cartao-teste" className="hover:text-white transition-colors">Cartao de Teste</Link></li>
              <li><Link href="/lorem-ipsum" className="hover:text-white transition-colors">Lorem Ipsum</Link></li>
              <li><Link href="/dados-json" className="hover:text-white transition-colors">Dados JSON</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-bold mb-3">Institucional</h3>
            <ul className="space-y-1 text-sm">
              <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/sobre" className="hover:text-white transition-colors">Sobre</Link></li>
              <li><Link href="/privacidade" className="hover:text-white transition-colors">Privacidade</Link></li>
              <li><Link href="/termos" className="hover:text-white transition-colors">Termos de Uso</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6">
          <p className="text-sm text-gray-500 mb-3">Nossos Sites</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {siteLinks.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">{s.name}</a>
            ))}
          </div>
        </div>
        <p className="text-center text-xs text-gray-600 mt-6">&copy; {new Date().getFullYear()} GeradorFacil. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
