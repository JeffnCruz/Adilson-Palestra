import React from 'react';
import AnimatedSection from './AnimatedSection';

export default function FAQ() {
  const faqs = [
    {
      q: "A palestra é personalizada?",
      a: "Sim. Antes de qualquer entrega, fazemos um diagnóstico do contexto da empresa. O conteúdo é construído com base nesse entendimento — não apenas adaptado superficialmente."
    },
    {
      q: "Qual a duração?",
      a: "As palestras têm duração média de 60 a 75 minutos, incluindo um momento final para perguntas e interação com o público, podendo ser adaptada conforme sua agenda."
    },
    {
      q: "É presencial ou online?",
      a: "Ambas as modalidades estão disponíveis. Atendemos presencialmente em todo o Brasil e também realizamos transmissões ao vivo com alta qualidade técnica para eventos remotos."
    },
    {
      q: "Como justificar o investimento para a diretoria?",
      a: "O foco é no ROI: redução de absenteísmo, aumento de engajamento e mitigação de riscos psicossociais. Saúde mental não é custo, é estratégia de produtividade."
    },
    {
      q: "Qual o investimento?",
      a: "O valor varia conforme a modalidade (presencial ou online), localização e número de palestras. Entre em contato para receber uma proposta personalizada para seu evento."
    }
  ];

  return (
    <section className="py-32 px-8 bg-[#FAFAFA]">
      <div className="max-w-4xl mx-auto">
        <AnimatedSection>
          <h2 className="font-baskervville font-medium text-[44px] tracking-tight text-center mb-16 text-[#182126]">
            Dúvidas
          </h2>
        </AnimatedSection>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <details className="group bg-[#F2F3F2] rounded-lg overflow-hidden transition-all duration-300" open={index === 0}>
              <summary className="list-none cursor-pointer p-8 flex items-center justify-between gap-4 select-none">
                <span className="font-manrope font-medium text-lg text-[#182126]">
                  {faq.q}
                </span>
                <div className="text-[#182126] group-open:rotate-180 transition-transform duration-300 flex items-center justify-center">
                  <iconify-icon icon="solar:alt-arrow-down-linear" width="20"></iconify-icon>
                </div>
              </summary>
              <div className="px-8 pb-8 transition-all duration-300">
                <p className="font-manrope text-base text-[#182126]/70 leading-relaxed max-w-3xl">
                  {faq.a}
                </p>
              </div>
            </details>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
