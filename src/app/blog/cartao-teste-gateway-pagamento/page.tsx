import Link from "next/link";
import MultiAd from "@/components/MultiAd";

export default function ArtigoCartao() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Article",
        headline: "Cartao de Teste para Gateway de Pagamento: Guia Completo",
        datePublished: "2026-11-20", author: { "@type": "Organization", name: "GeradorFacil" },
        publisher: { "@type": "Organization", name: "GeradorFacil" },
      }) }} />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <nav className="text-sm text-gray-500 mb-4">
          <Link href="/" className="hover:text-violet-600">Home</Link> &gt; <Link href="/blog" className="hover:text-violet-600">Blog</Link> &gt; <span className="text-gray-700">Cartao de Teste</span>
        </nav>
        <article className="prose max-w-none">
          <time className="text-xs text-gray-400">20/11/2026</time>
          <h1 className="text-3xl font-bold mt-2 mb-4">Cartao de Teste para Gateway de Pagamento: Guia Completo</h1>

          <p className="text-gray-600">Ao integrar gateways de pagamento como Stripe, PagSeguro, Mercado Pago ou Asaas, voce precisa de numeros de cartao de credito validos para testar o fluxo de checkout sem realizar transacoes reais. Neste guia, explicamos como funcionam os cartoes de teste e como gerar numeros validos para seus testes.</p>

          <h2 className="text-xl font-bold text-gray-900 mt-6">O que sao cartoes de teste?</h2>
          <p className="text-gray-600">Cartoes de teste sao numeros de cartao de credito que seguem o formato correto (algoritmo de Luhn) e os prefixos das bandeiras, mas nao estao vinculados a nenhuma conta bancaria real. Eles sao usados exclusivamente em ambientes de sandbox ou homologacao dos gateways de pagamento.</p>

          <h2 className="text-xl font-bold text-gray-900 mt-6">O algoritmo de Luhn</h2>
          <p className="text-gray-600">Todos os numeros de cartao de credito validos seguem o algoritmo de Luhn (tambem chamado de modulo 10), inventado por Hans Peter Luhn em 1954. O algoritmo funciona assim:</p>
          <ol className="list-decimal pl-5 text-gray-600 space-y-2">
            <li>Comecando pelo penultimo digito e indo da direita para a esquerda, dobre cada segundo digito.</li>
            <li>Se o resultado for maior que 9, subtraia 9.</li>
            <li>Some todos os digitos (os dobrados e os nao dobrados).</li>
            <li>Se o total for divisivel por 10, o numero e valido.</li>
          </ol>

          <h2 className="text-xl font-bold text-gray-900 mt-6">Prefixos das bandeiras</h2>
          <p className="text-gray-600">Cada bandeira de cartao tem prefixos especificos que identificam a rede:</p>
          <ul className="list-disc pl-5 text-gray-600 space-y-1">
            <li><strong>Visa:</strong> Comeca com 4, tem 16 digitos</li>
            <li><strong>Mastercard:</strong> Comeca com 51-55 ou 2221-2720, tem 16 digitos</li>
            <li><strong>American Express:</strong> Comeca com 34 ou 37, tem 15 digitos</li>
            <li><strong>Elo:</strong> Diversos prefixos brasileiros (636368, 438935, 504175, etc.), tem 16 digitos</li>
            <li><strong>Hipercard:</strong> Comeca com 606282, tem 16 digitos</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 mt-6">Numeros de teste dos gateways</h2>
          <p className="text-gray-600">Cada gateway de pagamento oferece numeros especificos para diferentes cenarios de teste:</p>
          <h3 className="text-lg font-bold text-gray-900 mt-4">Cenarios comuns</h3>
          <ul className="list-disc pl-5 text-gray-600 space-y-1">
            <li><strong>Pagamento aprovado:</strong> Numeros que sempre resultam em transacao bem-sucedida.</li>
            <li><strong>Pagamento recusado:</strong> Numeros que simulam cartao recusado pelo banco emissor.</li>
            <li><strong>Saldo insuficiente:</strong> Numeros que simulam falta de limite no cartao.</li>
            <li><strong>Erro de processamento:</strong> Numeros que simulam falha na comunicacao com a adquirente.</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 mt-6">CVV e data de validade em testes</h2>
          <p className="text-gray-600">Alem do numero do cartao, voce precisa de CVV e data de validade para testes. Na maioria dos gateways, qualquer CVV de 3 digitos (ou 4 para Amex) e qualquer data futura funcionam em modo sandbox. O nosso <Link href="/cartao-teste" className="text-violet-600 hover:underline">gerador de cartao de teste</Link> ja fornece esses dados automaticamente.</p>

          <h2 className="text-xl font-bold text-gray-900 mt-6">Boas praticas ao testar pagamentos</h2>
          <ol className="list-decimal pl-5 text-gray-600 space-y-2">
            <li><strong>Sempre use o modo sandbox/teste do gateway.</strong> Nunca teste com chaves de producao.</li>
            <li><strong>Teste todos os cenarios:</strong> Pagamento aprovado, recusado, timeout, e cartao vencido.</li>
            <li><strong>Verifique webhooks:</strong> Confirme que seu sistema recebe e processa corretamente as notificacoes do gateway.</li>
            <li><strong>Teste em dispositivos moveis:</strong> O fluxo de checkout pode se comportar diferente em telas pequenas.</li>
            <li><strong>Documente os cenarios testados:</strong> Mantenha uma planilha com os testes realizados e resultados.</li>
          </ol>

          <h2 className="text-xl font-bold text-gray-900 mt-6">Gere cartoes de teste agora</h2>
          <p className="text-gray-600">Use o <Link href="/cartao-teste" className="text-violet-600 hover:underline">Gerador de Cartao de Teste</Link> do GeradorFacil para criar numeros validos para Visa, Mastercard, Amex, Elo e Hipercard. Os numeros sao gerados com o algoritmo de Luhn, garantindo que passarao na validacao do gateway. 100% gratuito e processado no seu navegador.</p>
        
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
        <div className="mt-8 flex justify-between">
          <Link href="/blog/lorem-ipsum-historia-e-alternativas" className="text-violet-600 hover:underline text-sm">← Anterior: Lorem Ipsum</Link>
          <Link href="/blog/gerar-json-mock-api-desenvolvimento" className="text-violet-600 hover:underline text-sm">Proximo: JSON Mock →</Link>
        </div>
      </div>
    </>
  );
}
