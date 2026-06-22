"use client";

import { useState } from "react";

function CheckIcon() {
  return (
    <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const features = [
  {
    icon: "🤖",
    title: "Agentes de IA",
    desc: "Crie agentes inteligentes que qualificam, nutrem e convertem leads automaticamente no WhatsApp, 24 horas por dia.",
  },
  {
    icon: "🔄",
    title: "Roteamento Inteligente",
    desc: "Distribua conversas entre agentes e operadores humanos de forma automática usando round-robin ou probabilidade.",
  },
  {
    icon: "📊",
    title: "CRM Integrado",
    desc: "Sincronize automaticamente atividades, status de pipeline e dados de contatos com seu CRM existente.",
  },
  {
    icon: "📱",
    title: "Multi-canal",
    desc: "Conecte múltiplos números de WhatsApp e gerencie todas as conversas em um único painel centralizado.",
  },
  {
    icon: "⚡",
    title: "Respostas Instantâneas",
    desc: "Configure triggers, palavras-chave e fluxos automáticos para responder leads em segundos, não horas.",
  },
  {
    icon: "📈",
    title: "Analytics em Tempo Real",
    desc: "Monitore taxas de conversão, tempo de resposta, volume de sessões e desempenho de cada agente.",
  },
];

const steps = [
  {
    num: "01",
    title: "Conecte seu WhatsApp",
    desc: "Integre seu número de WhatsApp Business em minutos. Suporte a múltiplos canais simultâneos.",
  },
  {
    num: "02",
    title: "Configure seu Agente",
    desc: "Defina o perfil, personalidade e regras do agente de IA. Treine com seus scripts de vendas.",
  },
  {
    num: "03",
    title: "Automatize e Converta",
    desc: "O agente qualifica leads, agenda reuniões e passa para o humano no momento certo.",
  },
];

const testimonials = [
  {
    name: "Rodrigo Alves",
    role: "Head de Vendas · TechCorp",
    text: "Triplicamos nossa taxa de conversão no WhatsApp em 30 dias. O agente qualifica leads enquanto a equipe foca nos deals quentes.",
    avatar: "RA",
  },
  {
    name: "Fernanda Costa",
    role: "CEO · Agência Digital",
    text: "Conseguimos atender 5x mais leads com a mesma equipe. O roteamento inteligente faz toda a diferença.",
    avatar: "FC",
  },
  {
    name: "Marcos Lima",
    role: "Diretor Comercial · B2B SaaS",
    text: "A integração com nosso CRM foi perfeita. Hoje todo histórico de WhatsApp está centralizado automaticamente.",
    avatar: "ML",
  },
];

const plans = [
  {
    name: "Starter",
    price: "R$ 497",
    period: "/mês",
    desc: "Para equipes pequenas começando com automação",
    features: [
      "1 número WhatsApp",
      "3 agentes de IA",
      "1.000 sessões/mês",
      "CRM básico",
      "Suporte por email",
    ],
    cta: "Começar grátis",
    highlight: false,
  },
  {
    name: "Growth",
    price: "R$ 997",
    period: "/mês",
    desc: "Para times de vendas em crescimento",
    features: [
      "5 números WhatsApp",
      "10 agentes de IA",
      "10.000 sessões/mês",
      "CRM avançado + pipeline",
      "Roteamento inteligente",
      "Suporte prioritário",
    ],
    cta: "Começar grátis",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Sob consulta",
    period: "",
    desc: "Para operações de vendas de alto volume",
    features: [
      "Números ilimitados",
      "Agentes ilimitados",
      "Sessões ilimitadas",
      "Integrações customizadas",
      "SLA dedicado",
      "Onboarding guiado",
    ],
    cta: "Falar com vendas",
    highlight: false,
  },
];

export default function Home() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !name) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
    setLoading(false);
  }

  return (
    <div className="font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <WhatsAppIcon className="w-7 h-7 text-green-500" />
            <span className="font-bold text-lg text-gray-900">Super SDR</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-600">
            <a href="#features" className="hover:text-gray-900 transition-colors">
              Funcionalidades
            </a>
            <a href="#how" className="hover:text-gray-900 transition-colors">
              Como funciona
            </a>
            <a href="#pricing" className="hover:text-gray-900 transition-colors">
              Preços
            </a>
          </div>
          <a
            href="#signup"
            className="bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            Começar grátis
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-24 pb-20 px-4 sm:px-6 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 text-sm font-medium px-3 py-1.5 rounded-full mb-6">
              <WhatsAppIcon className="w-4 h-4" />
              <span>IA de Vendas para WhatsApp</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Seu time de SDR trabalhando <span className="text-green-500">24/7 no WhatsApp</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8 max-w-2xl mx-auto">
              Automatize prospecção, qualificação e follow-up com agentes de IA que conversam como
              humanos. Converta mais leads sem aumentar sua equipe.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="#signup"
                className="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors shadow-lg shadow-green-500/20"
              >
                Começar teste grátis
              </a>
              <a
                href="#how"
                className="border border-gray-200 hover:border-gray-300 text-gray-700 font-semibold px-8 py-4 rounded-xl text-lg transition-colors bg-white"
              >
                Ver como funciona
              </a>
            </div>
            <p className="text-sm text-gray-500 mt-4">
              14 dias grátis · Sem cartão de crédito · Cancele quando quiser
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-16 pt-10 border-t border-gray-100">
            {[
              { value: "3x", label: "mais conversões" },
              { value: "66k+", label: "sessões gerenciadas" },
              { value: "24/7", label: "atendimento ativo" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-bold text-gray-900">{s.value}</div>
                <div className="text-sm text-gray-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Tudo que você precisa para vender mais
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Uma plataforma completa de automação de vendas integrada ao WhatsApp.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-gray-50 rounded-2xl p-6 hover:bg-gray-100 transition-colors"
              >
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2 text-lg">{f.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how" className="py-20 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Como funciona</h2>
            <p className="text-lg text-gray-600">
              Configure em minutos, resultados desde o primeiro dia.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={step.num} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[calc(50%+3rem)] right-[-50%] h-px bg-gray-200" />
                )}
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
                  <div className="w-14 h-14 bg-green-500 text-white rounded-2xl flex items-center justify-center font-bold text-lg mx-auto mb-4">
                    {step.num}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2 text-lg">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Quem usa o Super SDR ama
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-gray-50 rounded-2xl p-6">
                <p className="text-gray-700 leading-relaxed mb-5 text-sm">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center font-semibold text-sm flex-shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Preços simples e transparentes
            </h2>
            <p className="text-lg text-gray-600">14 dias de teste grátis em todos os planos.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 ${
                  plan.highlight
                    ? "bg-green-500 text-white shadow-xl shadow-green-500/30"
                    : "bg-white border border-gray-100"
                }`}
              >
                {plan.highlight && (
                  <div className="inline-block bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">
                    MAIS POPULAR
                  </div>
                )}
                <h3
                  className={`font-bold text-xl mb-1 ${plan.highlight ? "text-white" : "text-gray-900"}`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-sm mb-4 ${plan.highlight ? "text-green-100" : "text-gray-500"}`}
                >
                  {plan.desc}
                </p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span
                    className={`text-4xl font-bold ${plan.highlight ? "text-white" : "text-gray-900"}`}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={`text-sm ${plan.highlight ? "text-green-100" : "text-gray-500"}`}
                  >
                    {plan.period}
                  </span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <svg
                        className={`w-5 h-5 flex-shrink-0 ${plan.highlight ? "text-green-100" : "text-green-500"}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className={plan.highlight ? "text-white" : "text-gray-700"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#signup"
                  className={`block w-full text-center py-3 px-6 rounded-xl font-semibold transition-colors ${
                    plan.highlight
                      ? "bg-white text-green-600 hover:bg-green-50"
                      : "bg-green-500 text-white hover:bg-green-600"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Signup */}
      <section id="signup" className="py-20 px-4 sm:px-6">
        <div className="max-w-xl mx-auto text-center">
          <WhatsAppIcon className="w-14 h-14 text-green-500 mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Pronto para automatizar suas vendas?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Comece seu teste grátis agora. Sem cartão de crédito necessário.
          </p>

          {submitted ? (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-8">
              <div className="text-4xl mb-3">🎉</div>
              <h3 className="font-bold text-gray-900 text-xl mb-2">Você está na lista!</h3>
              <p className="text-gray-600">
                Nossa equipe vai entrar em contato em breve pelo WhatsApp para começar seu
                onboarding.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Seu nome"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <input
                type="email"
                placeholder="Seu melhor email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-green-500 hover:bg-green-600 disabled:bg-green-400 text-white font-semibold py-3.5 px-8 rounded-xl text-lg transition-colors shadow-lg shadow-green-500/20"
              >
                {loading ? "Enviando..." : "Começar teste grátis →"}
              </button>
              <p className="text-xs text-gray-400">
                14 dias grátis · Cancele quando quiser · Sem cartão de crédito
              </p>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <WhatsAppIcon className="w-5 h-5 text-green-500" />
            <span className="font-bold text-gray-900">Super SDR</span>
          </div>
          <p className="text-sm text-gray-400">
            © 2026 Expert Integrado. Todos os direitos reservados.
          </p>
          <div className="flex gap-4 text-sm text-gray-500">
            <a href="#" className="hover:text-gray-900 transition-colors">
              Privacidade
            </a>
            <a href="#" className="hover:text-gray-900 transition-colors">
              Termos
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
