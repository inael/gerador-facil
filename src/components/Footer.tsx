import Link from "next/link";

const siteLinks = [
  { name: "SenhaSegura", url: "https://senha.itbooster.com.br" },
  { name: "AudioFacil", url: "https://audio.itbooster.com.br" },
  { name: "CalculaFacil", url: "https://calcula.itbooster.com.br" },
  { name: "ConverteFacil", url: "https://converte.itbooster.com.br" },
  { name: "CoresFacil", url: "https://cores.itbooster.com.br" },
  { name: "CurriculoFacil", url: "https://curriculo.itbooster.com.br" },
  { name: "DataFacil", url: "https://data.itbooster.com.br" },
  { name: "DescontoFacil", url: "https://desconto.itbooster.com.br" },
  { name: "ImagemFacil", url: "https://imagem.itbooster.com.br" },
  { name: "JogosFacil", url: "https://jogos.itbooster.com.br" },
  { name: "LegendaFacil", url: "https://legenda.itbooster.com.br" },
  { name: "MapaFacil", url: "https://mapa.itbooster.com.br" },
  { name: "NotaFacil", url: "https://nota.itbooster.com.br" },
  { name: "PDFRapido", url: "https://pdf.itbooster.com.br" },
  { name: "QRFacil", url: "https://qr.itbooster.com.br" },
  { name: "SaudeFacil", url: "https://saude.itbooster.com.br" },
  { name: "SorteioFacil", url: "https://sorteio.itbooster.com.br" },
  { name: "TextoFacil", url: "https://texto.itbooster.com.br" },
  { name: "TimerFacil", url: "https://timer.itbooster.com.br" },
  { name: "ValidaFacil", url: "https://valida.itbooster.com.br" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 font-bold text-gray-900 mb-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
                </svg>
              </span>
              GeradorFacil
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Ferramentas online gratuitas para gerar dados de teste. 100% no navegador, sem envio de dados.
            </p>
          </div>

          {/* Ferramentas */}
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

          {/* Institucional */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Institucional</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/blog" className="text-gray-500 hover:text-gray-700 transition-colors">Blog</Link></li>
              <li><Link href="/sobre" className="text-gray-500 hover:text-gray-700 transition-colors">Sobre</Link></li>
              <li><Link href="/privacidade" className="text-gray-500 hover:text-gray-700 transition-colors">Privacidade</Link></li>
              <li><Link href="/termos" className="text-gray-500 hover:text-gray-700 transition-colors">Termos de Uso</Link></li>
            </ul>
          </div>

          {/* Mais ferramentas */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Mais ferramentas</h3>
            <div className="flex flex-wrap gap-2">
              {siteLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener"
                  className="bg-gray-100 text-gray-600 rounded-full px-3 py-1 text-xs hover:bg-blue-50 hover:text-blue-600 transition-colors"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400">
            &copy; {new Date().getFullYear()} GeradorFacil. Todos os direitos reservados.
          </p>
          <p className="text-xs text-gray-400">
            Feito com cuidado por{" "}
            <a href="https://itbooster.com.br" target="_blank" rel="noopener" className="text-gray-500 hover:text-blue-600 transition-colors">
              IT Booster
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
