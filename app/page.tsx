"use client";
import React, { useState } from "react";

export default function Page() {
  const [consent, setConsent] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!consent) {
      alert("Por favor, aceite a Política de Privacidade.");
      return;
    }
    const data = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/contato", { method: "POST", body: data });
      if (!res.ok) throw new Error("Erro no envio");
      setSent(true);
      (e.currentTarget as HTMLFormElement).reset();
      setConsent(false);
    } catch (err) {
      alert("Não foi possível enviar agora. Tente novamente.");
    }
  }

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#inicio" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-2xl bg-emerald-600 flex items-center justify-center text-white font-bold">LL</div>
            <div className="leading-tight">
              <p className="font-semibold text-gray-900">Longara & Longara</p>
              <p className="text-xs text-gray-500">Advocacia Civil e Criminal</p>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#sobre" className="hover:text-emerald-600">Sobre</a>
            <a href="#servicos" className="hover:text-emerald-600">Serviços</a>
            <a href="#equipe" className="hover:text-emerald-600">Equipe</a>
            <a href="#contato" className="hover:text-emerald-600">Contato</a>
            <a href="#mapa" className="hover:text-emerald-600">Mapa</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="#contato" className="hidden sm:inline-block px-4 py-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 transition shadow-sm">
              Solicitar Consulta
            </a>
            <a
              href="https://wa.me/5555996929209?text=Ol%C3%A1%2C%20vi%20o%20site%20e%20quero%20agendar%20uma%20consulta%20com%20o%20Dr.%20Guilherme%20Longara."
              target="_blank" rel="noreferrer"
              className="px-4 py-2 rounded-xl border border-emerald-700 text-emerald-700 hover:bg-emerald-50 transition">
              WhatsApp
            </a>
          </div>
        </div>
      </header>

      <section id="inicio" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/60 to-white" />
        <div className="relative max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl md:text-5xl font-semibold text-gray-900 leading-tight">
              Defesa técnica com <span className="text-emerald-700">estratégia</span> e humanidade.
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Soluções jurídicas personalizadas em <strong>Civil</strong>, <strong>Criminal</strong>, <strong>Empresarial</strong>,
              <strong> Imobiliário</strong>, <strong>Previdenciário</strong> e <strong>Trabalhista</strong>.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#contato" className="px-5 py-3 rounded-2xl bg-emerald-600 text-white hover:bg-emerald-700 shadow">Solicitar Consulta</a>
              <a
                href="https://wa.me/5555996929209?text=Ol%C3%A1%2C%20vi%20o%20site%20e%20quero%20agendar%20uma%20consulta%20com%20o%20Dr.%20Guilherme%20Longara."
                target="_blank" rel="noreferrer"
                className="px-5 py-3 rounded-2xl border border-gray-300 text-gray-700 hover:bg-gray-50">
                Falar no WhatsApp
              </a>
            </div>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { t: "Experiência", s: "Mais de 10 anos" },
                { t: "Especialização", s: "Civil & Criminal" },
                { t: "Atendimento", s: "No tempo do cliente" },
                { t: "Resultados", s: "835+ casos" },
              ].map((c, i) => (
                <div key={i} className="rounded-2xl border border-gray-200 bg-white p-3 text-center">
                  <p className="text-sm font-medium text-gray-900">{c.t}</p>
                  <p className="text-xs text-gray-500">{c.s}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden border border-gray-200 bg-white aspect-[4/5] md:aspect-auto">
            <div className="absolute inset-0 grid place-items-center text-center p-8">
              <div>
                <div className="mx-auto w-28 h-28 rounded-full bg-emerald-100 grid place-items-center text-emerald-700 text-3xl font-bold">LL</div>
                <p className="mt-4 text-gray-600">Substitua por sua foto profissional no deploy.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="sobre" className="py-14 md:py-20 border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">Sobre o Escritório</h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            O <strong>Longara & Longara Advocacia Civil e Criminal</strong> é reconhecido pela excelência em serviços
            jurídicos, oferecendo soluções <strong>personalizadas e eficazes</strong> para cada cliente. Sediado em
            <strong> Caçapava do Sul/RS</strong>, atuamos com foco no resultado, na ética e no compromisso de
            <strong> defender seus direitos com precisão e dedicação</strong>.
          </p>
        </div>
      </section>

      <section id="servicos" className="py-14 md:py-20 bg-emerald-50/40">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 text-center">Nossos Serviços Jurídicos</h2>
          <p className="mt-2 text-center text-gray-600 max-w-2xl mx-auto">
            Soluções completas para atender suas necessidades legais com agilidade e transparência.
          </p>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                title: "Direito Civil",
                desc: "Contratos, responsabilidade civil, família, sucessões e questões patrimoniais.",
                items: ["Ações de Família","Indenizações","Revisões contratuais","Execuções e Cobranças","Obrigação de Fazer/Não Fazer"],
              },
              {
                title: "Direito Criminal",
                desc: "Defesa criminal, habeas corpus, recursos e acompanhamento processual completo.",
                items: ["Defesa em Inquérito","Medidas Cautelares","Audiências e Júri","Habeas Corpus","Recursos"],
              },
              {
                title: "Direito Empresarial",
                desc: "Consultoria para empresas, contratos e questões societárias.",
                items: ["Contratos Comerciais","Compliance","Cobranças","Recuperação de Crédito"],
              },
              {
                title: "Direito Imobiliário",
                desc: "Compra e venda, locações e regularizações.",
                items: ["Usucapião","Regularização Fundiária","Reintegração de Posse","Contratos & Locação"],
              },
              {
                title: "Direito Previdenciário",
                desc: "Aposentadorias, auxílios e revisões.",
                items: ["Aposentadoria","Auxílio-Doença","BPC/LOAS","Revisões","Ações contra o INSS"],
              },
              {
                title: "Direito Trabalhista",
                desc: "Reclamações, rescisões, acordos e assédio moral.",
                items: ["Reclamações Trabalhistas","Rescisões e Acordos","Acidentes de Trabalho","Assédio Moral"],
              },
            ].map((s, i) => (
              <div key={i} className="rounded-2xl bg-white border border-gray-200 p-6 hover:shadow-md transition">
                <h3 className="text-lg font-semibold text-gray-900">{s.title}</h3>
                <p className="mt-1 text-sm text-gray-600">{s.desc}</p>
                <ul className="mt-4 space-y-1 text-sm text-gray-600 list-disc list-inside">
                  {s.items.map((li, k) => (<li key={k}>{li}</li>))}
                </ul>
                <a href="#contato" className="mt-4 inline-block text-emerald-700 text-sm font-medium">Saiba mais →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="rounded-3xl bg-emerald-600 text-white p-8 text-center">
            <h3 className="text-2xl font-semibold">Precisando de orientação agora?</h3>
            <p className="mt-2 text-emerald-100">Fale com a nossa equipe e receba atendimento ágil e humanizado.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <a href="#contato" className="px-5 py-3 rounded-2xl bg-white text-emerald-700 font-medium">Solicitar Consulta</a>
              <a
                href="https://wa.me/5555996929209?text=Ol%C3%A1%2C%20vi%20o%20site%20e%20quero%20agendar%20uma%20consulta%20com%20o%20Dr.%20Guilherme%20Longara."
                target="_blank" rel="noreferrer"
                className="px-5 py-3 rounded-2xl border border-white/60">Falar no WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      <section id="equipe" className="py-14 md:py-20 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 text-center">Nossa Equipe</h2>
          <p className="mt-2 text-center text-gray-600 max-w-2xl mx-auto">
            Profissionais experientes e dedicados, comprometidos em oferecer o melhor atendimento jurídico.
          </p>
          <div className="mt-8 grid sm:grid-cols-2 gap-6">
            <article className="rounded-3xl border border-gray-200 overflow-hidden bg-white">
              <div className="h-60 bg-gray-100 grid place-items-center">
                <div className="w-28 h-28 rounded-full bg-emerald-100 grid place-items-center text-emerald-700 text-2xl font-bold">GL</div>
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-gray-900">Dr. Guilherme Longara</h3>
                <p className="text-sm text-gray-500">Advogado Sócio-Fundador – OAB/RS 108.346</p>
                <p className="mt-3 text-sm text-gray-600">
                  <strong>Direito Civil e Criminal</strong>. Atuação estratégica em defesa, júri e resolução de conflitos.
                </p>
              </div>
            </article>
            <article className="rounded-3xl border border-gray-200 overflow-hidden bg-white">
              <div className="h-60 bg-gray-100 grid place-items-center">
                <div className="w-28 h-28 rounded-full bg-emerald-100 grid place-items-center text-emerald-700 text-2xl font-bold">AC</div>
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-gray-900">Dra. Ana Célia Longara</h3>
                <p className="text-sm text-gray-500">Advogada Sócia – OAB/RS (inserir)</p>
                <p className="mt-3 text-sm text-gray-600">
                  <strong>Direito Previdenciário e Trabalhista</strong>. Foco em benefícios do INSS e direitos do trabalhador.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-emerald-50/40">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 text-center">Por que escolher nosso escritório?</h2>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { t: "Experiência Comprovada", s: "Mais de uma década nos maiores ritos." },
              { t: "Atendimento Ágil", s: "Respostas céleres e acompanhamento." },
              { t: "Resultados Eficazes", s: "Alto índice de êxito nos casos." },
              { t: "Humanização", s: "Cuidado e atenção em cada etapa." },
            ].map((b, i) => (
              <div key={i} className="rounded-2xl bg-white border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-900">{b.t}</h3>
                <p className="mt-2 text-sm text-gray-600">{b.s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className="py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">Entre em Contato</h2>
            <p className="mt-2 text-gray-600">Estamos prontos para ajudar. Agende sua consulta agora mesmo.</p>
            <div className="mt-6 space-y-3 text-sm">
              <p><span className="font-medium">Endereço:</span> Rua 7 de Setembro, 252 – Caçapava do Sul/RS – CEP 96570-000</p>
              <p><span className="font-medium">Telefone/WhatsApp:</span> (55) 99692-9209</p>
              <p><span className="font-medium">E-mail:</span> guilherme.longara@gmail.com</p>
              <p><span className="font-medium">Horário:</span> Seg a Sex, 13h às 17h30 | Plantão 24h: (55) 99647-6799</p>
              <div className="flex gap-3 pt-2">
                <a href="https://wa.me/5555996929209?text=Ol%C3%A1%2C%20vi%20o%20site%20e%20quero%20agendar%20uma%20consulta%20com%20o%20Dr.%20Guilherme%20Longara." target="_blank" className="text-emerald-700 underline">WhatsApp</a>
                <a href="#" className="text-emerald-700 underline">Instagram</a>
                <a href="#" className="text-emerald-700 underline">Facebook</a>
                <a href="#" className="text-emerald-700 underline">LinkedIn</a>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-3xl border border-gray-200 p-6 bg-white shadow-sm">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-700">Nome completo</label>
                <input name="nome" required className="mt-1 w-full rounded-xl border-gray-300 focus:ring-emerald-600 focus:border-emerald-600" />
              </div>
              <div>
                <label className="text-sm text-gray-700">E-mail</label>
                <input name="email" type="email" required className="mt-1 w-full rounded-xl border-gray-300 focus:ring-emerald-600 focus:border-emerald-600" />
              </div>
              <div>
                <label className="text-sm text-gray-700">Telefone</label>
                <input name="telefone" required className="mt-1 w-full rounded-xl border-gray-300 focus:ring-emerald-600 focus:border-emerald-600" placeholder="(55) 9 9692-9209" />
              </div>
              <div>
                <label className="text-sm text-gray-700">Assunto</label>
                <select name="assunto" className="mt-1 w-full rounded-xl border-gray-300 focus:ring-emerald-600 focus:border-emerald-600">
                  {["Consultoria Civil","Consultoria Criminal","Consultoria Empresarial","Consultoria Imobiliária","Consultoria Previdenciária","Consultoria Trabalhista","Outro"].map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label className="text-sm text-gray-700">Mensagem</label>
              <textarea name="mensagem" rows={5} className="mt-1 w-full rounded-xl border-gray-300 focus:ring-emerald-600 focus:border-emerald-600" placeholder="Descreva brevemente seu caso ou dúvida..." />
            </div>

            <label className="mt-4 flex items-start gap-2 text-sm text-gray-700">
              <input type="checkbox" checked={consent} onChange={() => setConsent(v => !v)} className="mt-1" />
              <span>Li e concordo com a <a href="#politica" className="underline text-emerald-700">Política de Privacidade</a>.</span>
            </label>

            <button type="submit" className="mt-5 w-full rounded-2xl bg-emerald-600 text-white py-3 hover:bg-emerald-700">
              {sent ? "Mensagem enviada!" : "Enviar Mensagem"}
            </button>

            <p className="mt-3 text-xs text-gray-500">
              * Este site possui caráter informativo, não constituindo promessa de resultado. OAB/RS 108.346.
            </p>
          </form>
        </div>
      </section>

      <section id="mapa" className="pb-14">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 text-center">Nossa Localização</h2>
          <div className="mt-6 rounded-3xl overflow-hidden border border-gray-200">
            <iframe
              title="Mapa Longara & Longara"
              width="100%" height="380" loading="lazy" style={{ border: 0 }}
              src={`https://www.google.com/maps?q=Rua%207%20de%20Setembro%20252%20Ca%C3%A7apava%20do%20Sul%20RS&output=embed`}
              allowFullScreen />
          </div>
        </div>
      </section>

      <footer className="bg-gray-50 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-2xl bg-emerald-600 flex items-center justify-center text-white font-bold">LL</div>
              <p className="font-semibold text-gray-900">Longara & Longara</p>
            </div>
            <p className="mt-3 text-sm text-gray-600 max-w-sm">
              Especialistas em Direito Civil e Criminal. Defendemos seus direitos com precisão e dedicação.
            </p>
            <div className="mt-3 flex gap-3 text-sm">
              <a href="https://wa.me/5555996929209?text=Ol%C3%A1%2C%20vi%20o%20site%20e%20quero%20agendar%20uma%20consulta%20com%20o%20Dr.%20Guilherme%20Longara." className="text-emerald-700 underline">WhatsApp</a>
              <a href="#" className="text-emerald-700 underline">Instagram</a>
              <a href="#" className="text-emerald-700 underline">Facebook</a>
              <a href="#" className="text-emerald-700 underline">LinkedIn</a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900">Navegação</h4>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li><a href="#inicio" className="hover:text-emerald-700">Início</a></li>
              <li><a href="#sobre" className="hover:text-emerald-700">Sobre</a></li>
              <li><a href="#servicos" className="hover:text-emerald-700">Serviços</a></li>
              <li><a href="#equipe" className="hover:text-emerald-700">Equipe</a></li>
              <li><a href="#contato" className="hover:text-emerald-700">Contato</a></li>
              <li><a href="#politica" className="hover:text-emerald-700">Política de Privacidade</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900">Contato</h4>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li>Rua 7 de Setembro, 252 – Caçapava do Sul/RS</li>
              <li>CEP 96570-000</li>
              <li>(55) 99692-9209 • Plantão 24h: (55) 99647-6799</li>
              <li>guilherme.longara@gmail.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200">
          <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-gray-500">
            <p>© {new Date().getFullYear()} Longara & Longara Advocacia. Todos os direitos reservados.</p>
            <p id="politica">Este site usa cookies para melhorar sua experiência (LGPD).</p>
          </div>
        </div>
      </footer>

      <a
        href="https://wa.me/5555996929209?text=Ol%C3%A1%2C%20vi%20o%20site%20e%20quero%20agendar%20uma%20consulta%20com%20o%20Dr.%20Guilherme%20Longara."
        target="_blank" rel="noreferrer"
        className="fixed bottom-5 right-5 rounded-full shadow-lg bg-emerald-600 text-white px-4 py-3 md:px-5 md:py-4 hover:bg-emerald-700"
        aria-label="Conversar no WhatsApp">
        WhatsApp
      </a>
    </div>
  );
}
