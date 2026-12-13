import Link from "next/link";
import MultiAd from "@/components/MultiAd";

const tools = [
  {
    name: "Gerador de CPF",
    desc: "Gere CPFs validos com digitos verificadores corretos. Opcao por estado.",
    href: "/gerador-cpf",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z" />
      </svg>
    ),
    color: "from-blue-500 to-indigo-500",
    bg: "bg-blue-50",
    text: "text-blue-600",
  },
  {
    name: "Gerador de CNPJ",
    desc: "Gere CNPJs validos para testes de software. Com ou sem formatacao.",
    href: "/gerador-cnpj",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 0h.008v.008h-.008V7.5z" />
      </svg>
    ),
    color: "from-violet-500 to-purple-500",
    bg: "bg-violet-50",
    text: "text-violet-600",
  },
  {
    name: "Dados Ficticios",
    desc: "Pessoa completa ficticia: nome, CPF, RG, endereco, telefone e email.",
    href: "/dados-ficticios",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
    color: "from-emerald-500 to-teal-500",
    bg: "bg-emerald-50",
    text: "text-emerald-600",
  },
  {
    name: "Cartao de Teste",
    desc: "Numeros de cartao validos (Luhn) por bandeira. Apenas para testes.",
    href: "/cartao-teste",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
      </svg>
    ),
    color: "from-rose-500 to-pink-500",
    bg: "bg-rose-50",
    text: "text-rose-600",
  },
  {
    name: "Lorem Ipsum",
    desc: "Texto placeholder em Lorem Ipsum classico, Mussum Ipsum ou portugues.",
    href: "/lorem-ipsum",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
    color: "from-sky-500 to-cyan-500",
    bg: "bg-sky-50",
    text: "text-sky-600",
  },
  {
    name: "Dados JSON",
    desc: "Defina um schema e gere N registros aleatorios em JSON para mock de APIs.",
    href: "/dados-json",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
    color: "from-amber-500 to-orange-500",
    bg: "bg-amber-50",
    text: "text-amber-600",
  },
];

const features = [
  {
    title: "100% Gratuito",
    desc: "Sem custos, sem limites de uso. Use quantas vezes quiser.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Sem Cadastro",
    desc: "Nenhum login ou email necessario. Acesse e use direto.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
  },
  {
    title: "No Navegador",
    desc: "Tudo roda localmente. Nenhum dado e enviado a servidores.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25A2.25 2.25 0 015.25 3h13.5A2.25 2.25 0 0121 5.25z" />
      </svg>
    ),
  },
];

const faqItems = [
  { q: "O CPF gerado e valido?", a: "Sim, os digitos verificadores sao calculados corretamente. Porem, o CPF nao pertence a nenhuma pessoa real e deve ser usado apenas para testes." },
  { q: "Os dados sao enviados para algum servidor?", a: "Nao. Tudo funciona 100% no navegador. Nenhum dado e enviado externamente." },
  { q: "O cartao gerado funciona para compras?", a: "Nao. Os numeros passam no Luhn mas nao estao vinculados a contas reais. Uso exclusivo para testes." },
  { q: "Preciso me cadastrar?", a: "Nao. Todas as ferramentas sao gratuitas e sem cadastro." },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/80 via-white to-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(59,130,246,0.12),transparent)]" />
        <div className="relative max-w-4xl mx-auto px-4 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-4 py-1.5 text-sm font-medium text-blue-700 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            100% gratuito e sem cadastro
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900">
            Geradores de Dados
            <br />
            <span className="text-gradient">Online e Gratuitos</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Gere CPF, CNPJ, dados ficticios e mais para testes de software. Sem cadastro, sem envio de dados, 100% no navegador.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/gerador-cpf" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-base font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all">
              Gerar Dados Agora
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
            </Link>
            <Link href="#ferramentas" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-base font-medium text-gray-700 bg-white border border-gray-200 shadow-sm hover:shadow-md hover:border-gray-300 transition-all">
              Ver Ferramentas
            </Link>
          </div>
        </div>
      </section>

      {/* Features 3-col */}
      <section className="max-w-4xl mx-auto px-4 -mt-4 mb-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {features.map((f) => (
            <div key={f.title} className="flex items-start gap-3 p-4 rounded-xl bg-white border border-gray-100 shadow-sm">
              <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-blue-50 text-blue-600 shrink-0">
                {f.icon}
              </span>
              <div>
                <p className="text-sm font-semibold text-gray-900">{f.title}</p>
                <p className="text-xs text-gray-500 mt-0.5">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tools grid */}
      <section id="ferramentas" className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Escolha uma ferramenta</h2>
          <p className="mt-3 text-gray-500">Selecione o tipo de dado que precisa gerar para seus testes</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {tools.map((t) => (
            <Link key={t.href} href={t.href} className="group card-hover bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${t.bg} ${t.text} mb-4`}>
                {t.icon}
              </div>
              <h3 className="font-bold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">{t.name}</h3>
              <p className="text-sm text-gray-500 mt-2 leading-relaxed">{t.desc}</p>
              <span className="inline-flex items-center gap-1 text-blue-600 text-sm font-medium mt-4 group-hover:gap-2 transition-all">
                Usar agora
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <MultiAd />

      {/* About */}
      <section className="max-w-3xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Sobre o GeradorFacil</h2>
        <div className="text-gray-600 space-y-4 leading-relaxed">
          <p>O GeradorFacil e um conjunto de ferramentas online gratuitas para gerar dados de teste validos. Desenvolvedores, QAs e estudantes usam nossas ferramentas para preencher formularios, testar validacoes e simular cenarios em ambientes de desenvolvimento e homologacao.</p>
          <p>Todas as ferramentas funcionam inteiramente no seu navegador. Nenhum dado e enviado para servidores externos, garantindo total privacidade e seguranca. Os dados gerados seguem os algoritmos oficiais (digitos verificadores de CPF/CNPJ e algoritmo de Luhn para cartoes), mas nao correspondem a documentos ou contas reais.</p>
          <div className="p-4 rounded-xl bg-blue-50 border border-blue-100">
            <p className="text-blue-800 text-sm"><strong>Importante:</strong> Os dados gerados sao exclusivamente para fins de teste de software. O uso para fraude ou qualquer atividade ilegal e expressamente proibido.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Perguntas Frequentes</h2>
        <div className="space-y-4">
          {faqItems.map((f) => (
            <details key={f.q} className="group bg-white rounded-xl border border-gray-100 shadow-sm">
              <summary className="flex items-center justify-between cursor-pointer px-6 py-4 text-gray-900 font-medium text-sm list-none">
                {f.q}
                <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
              </summary>
              <div className="px-6 pb-4 text-sm text-gray-600 leading-relaxed">{f.a}</div>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
