import Link from "next/link";
import MultiAd from "@/components/MultiAd";

const tools = [
  { name: "Gerador de CPF", desc: "Gere CPFs validos com digitos verificadores corretos. Opcao por estado.", href: "/gerador-cpf", icon: "🪪" },
  { name: "Gerador de CNPJ", desc: "Gere CNPJs validos para testes de software. Com ou sem formatacao.", href: "/gerador-cnpj", icon: "🏢" },
  { name: "Dados Ficticios", desc: "Pessoa completa ficticia: nome, CPF, RG, endereco, telefone e email.", href: "/dados-ficticios", icon: "👤" },
  { name: "Cartao de Teste", desc: "Numeros de cartao validos (Luhn) por bandeira. Apenas para testes.", href: "/cartao-teste", icon: "💳" },
  { name: "Lorem Ipsum", desc: "Texto placeholder em Lorem Ipsum classico, Mussum Ipsum ou portugues.", href: "/lorem-ipsum", icon: "📝" },
  { name: "Dados JSON", desc: "Defina um schema e gere N registros aleatorios em JSON para mock de APIs.", href: "/dados-json", icon: "📊" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "O CPF gerado e valido?", acceptedAnswer: { "@type": "Answer", text: "Sim, os digitos verificadores sao calculados corretamente. Porem, o CPF nao pertence a nenhuma pessoa real e deve ser usado apenas para testes." } },
    { "@type": "Question", name: "Os dados sao enviados para algum servidor?", acceptedAnswer: { "@type": "Answer", text: "Nao. Tudo funciona 100% no navegador. Nenhum dado e enviado externamente." } },
    { "@type": "Question", name: "O cartao gerado funciona para compras?", acceptedAnswer: { "@type": "Answer", text: "Nao. Os numeros passam no Luhn mas nao estao vinculados a contas reais. Uso exclusivo para testes." } },
    { "@type": "Question", name: "Preciso me cadastrar?", acceptedAnswer: { "@type": "Answer", text: "Nao. Todas as ferramentas sao gratuitas e sem cadastro." } },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <section className="bg-gradient-to-br from-violet-600 to-purple-700 text-white py-16 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Geradores de Dados Online e Gratuitos</h1>
          <p className="text-violet-100 text-lg">Gere CPF, CNPJ, dados ficticios e mais para testes de software. Sem cadastro, sem envio de dados.</p>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-center mb-8">Escolha uma ferramenta</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((t) => (
            <Link key={t.href} href={t.href} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md hover:border-violet-200 transition-all group">
              <span className="text-3xl mb-3 block">{t.icon}</span>
              <h3 className="font-bold text-lg text-gray-900 group-hover:text-violet-600 transition-colors">{t.name}</h3>
              <p className="text-sm text-gray-500 mt-2">{t.desc}</p>
              <span className="text-violet-600 text-sm font-medium mt-3 inline-block">Usar agora &rarr;</span>
            </Link>
          ))}
        </div>
      </section>
      <MultiAd />
      <section className="max-w-3xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-4">Sobre o GeradorFacil</h2>
        <div className="text-gray-600 space-y-4">
          <p>O GeradorFacil e um conjunto de ferramentas online gratuitas para gerar dados de teste validos. Desenvolvedores, QAs e estudantes usam nossas ferramentas para preencher formularios, testar validacoes e simular cenarios em ambientes de desenvolvimento e homologacao.</p>
          <p>Todas as ferramentas funcionam inteiramente no seu navegador. Nenhum dado e enviado para servidores externos, garantindo total privacidade e seguranca. Os dados gerados seguem os algoritmos oficiais (digitos verificadores de CPF/CNPJ e algoritmo de Luhn para cartoes), mas nao correspondem a documentos ou contas reais.</p>
          <p><strong>Importante:</strong> Os dados gerados sao exclusivamente para fins de teste de software. O uso para fraude ou qualquer atividade ilegal e expressamente proibido.</p>
        </div>
      </section>
    </>
  );
}
