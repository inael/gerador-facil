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
  { name: 'LegendaFacil', url: 'https://legenda.itbooster.com.br' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2.5 font-bold text-gray-900 mb-3">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 text-white text-xs">G</span>
              GeradorFacil
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">Ferramentas online gratuitas para gerar dados de teste. 100% no navegador, sem envio de dados.</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Ferramentas</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/gerador-cpf" className="text-gray-500 hover:text-gray-700 transition-colors">Gerador de CPF</Link></li>
              <li><Link href="/gerador-cnpj" className="text-gray-500 hover:text-gray-700 transition-colors">Gerador de CNPJ</Link></li>
              <li><Link href="/dados-ficticios" className="text-gray-500 hover:text-gray-700 transition-colors">Dados Ficticios</Link></li>
              <li><Link href="/cartao-teste" className="text-gray-500 hover:text-gray-700 transition-colors">Cartao de Teste</Link></li>
              <li><Link href="/lorem-ipsum" className="text-gray-500 hover:text-gray-700 transition-colors">Lorem Ipsum</Link></li>
              <li><Link href="/dados-json" className="text-gray-500 hover:text-gray-700 transition-colors">Dados JSON</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Institucional</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/blog" className="text-gray-500 hover:text-gray-700 transition-colors">Blog</Link></li>
              <li><Link href="/sobre" className="text-gray-500 hover:text-gray-700 transition-colors">Sobre</Link></li>
              <li><Link href="/privacidade" className="text-gray-500 hover:text-gray-700 transition-colors">Privacidade</Link></li>
              <li><Link href="/termos" className="text-gray-500 hover:text-gray-700 transition-colors">Termos de Uso</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-10 pt-8">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">Ferramentas Gratuitas IT Booster</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5">
            {siteLinks.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">{s.name}</a>
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-8">&copy; {new Date().getFullYear()} GeradorFacil. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
