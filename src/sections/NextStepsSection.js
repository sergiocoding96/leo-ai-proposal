import React from 'react';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import AnimatedCounter from '../components/AnimatedCounter';

const NextStepsSection = () => {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const steps = [
    {
      number: 1,
      title: 'Piloto Agente Operaciones',
      timing: 'Enero 2025',
      description: 'Comenzamos con el agente mas rapido de implementar. Ves resultados en semanas, no meses.',
      deliverables: [
        'Automatizacion de 40 pedidos/dia',
        'Alertas inteligentes de stock',
        'Panel de control en tiempo real'
      ],
      investment: 13495,
      icon: '🚀'
    },
    {
      number: 2,
      title: 'Check-In 30 Dias',
      timing: 'Febrero 2025',
      description: 'Revisamos metricas juntos. Si el ROI no es visible, decides si continuar sin ninguna obligacion.',
      deliverables: [
        'Informe detallado de ahorro',
        'Metricas de eficiencia',
        'Recomendaciones de optimizacion'
      ],
      investment: 0,
      icon: '📊'
    },
    {
      number: 3,
      title: 'Expansion por Fases',
      timing: 'Q1-Q3 2025',
      description: 'Anadimos agentes de Compras y Ventas segun tu ritmo. Cada uno independiente pero mas potente junto.',
      deliverables: [
        'Agente Compras: verificacion automatica',
        'Agente Ventas: descubrimiento de leads',
        'Integraciones entre agentes'
      ],
      investment: 48990,
      icon: '📈'
    },
    {
      number: 4,
      title: 'Partnership Continuo',
      timing: '2025 y mas alla',
      description: 'Mantenimiento mensual, mejoras continuas, soporte prioritario. Tu socio tecnologico a largo plazo.',
      deliverables: [
        'Soporte 24/5 con SLA garantizado',
        'Actualizaciones mensuales incluidas',
        'Expansion segun necesidades'
      ],
      investment: null,
      investmentLabel: null,
      icon: '🤝'
    }
  ];

  const summary = {
    totalYear1Investment: 74473,
    totalYear1Value: 229196,
    netProfit: 154723,
    paybackMonths: 3.9
  };

  const contactInfo = {
    company: 'Pedicel Marketing',
    contact: 'Leo',
    email: 'leo@pedicel.marketing',
    phone: '+34 XXX XXX XXX'
  };

  return (
    <section id="next-steps" className="py-24 bg-white">
      <div className="section-container">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary-100 text-primary-800 rounded-full text-sm font-semibold mb-6">
            Proximos Pasos
          </span>
          <h2 className="section-title">
            Empecemos <span className="text-primary-600">Juntos</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Un proceso claro, sin riesgos, a tu ritmo
          </p>
        </AnimatedSection>

        {/* Steps Timeline */}
        <AnimatedSection delay={0.1} className="mb-16">
          <div className="relative">
            {/* Timeline line - desktop */}
            <div className="absolute top-12 left-0 right-0 h-1 bg-neutral-200 hidden lg:block" />

            <div className="grid lg:grid-cols-4 gap-6">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  {/* Step number badge */}
                  <div className="flex justify-center mb-4">
                    <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center shadow-lg relative z-10">
                      <span className="text-3xl">{step.icon}</span>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-6 shadow-lg border border-neutral-100 h-full">
                    <div className="text-center mb-4">
                      <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-bold mb-2">
                        PASO {step.number}
                      </span>
                      <h3 className="text-lg font-bold text-neutral-900">{step.title}</h3>
                      <p className="text-primary-600 font-medium text-sm">{step.timing}</p>
                    </div>

                    <p className="text-neutral-600 text-sm mb-4 text-center">
                      {step.description}
                    </p>

                    <ul className="space-y-2 mb-4">
                      {step.deliverables.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-neutral-700">
                          <svg className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>

                    {step.investment > 0 && (
                      <div className="text-center pt-4 border-t border-neutral-100">
                        <p className="text-sm text-neutral-500">Inversion</p>
                        <p className="text-xl font-bold text-neutral-800">
                          {formatCurrency(step.investment)}
                          {step.investmentLabel && <span className="text-sm font-normal">{step.investmentLabel}</span>}
                        </p>
                      </div>
                    )}

                    {step.investment === null && (
                      <div className="text-center pt-4 border-t border-neutral-100">
                        <p className="text-sm text-neutral-500">Inversion</p>
                        <p className="text-lg font-bold text-neutral-800">Por decidir</p>
                      </div>
                    )}

                    {step.investment === 0 && (
                      <div className="text-center pt-4 border-t border-neutral-100">
                        <p className="text-sm text-neutral-500">Punto de decision</p>
                        <p className="text-lg font-bold text-green-600">Sin obligacion</p>
                      </div>
                    )}
                  </div>

                  {/* Arrow between steps - desktop only */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-12 -right-3 transform z-20">
                      <svg className="w-6 h-6 text-primary-400" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
                      </svg>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Investment Summary */}
        <AnimatedSection delay={0.3} className="mb-16">
          <div className="bg-gradient-to-br from-neutral-50 to-neutral-100 rounded-2xl p-8 border border-neutral-200">
            <h3 className="text-2xl font-bold text-neutral-900 mb-8 text-center">
              Resumen de la Inversion - Ano 1
            </h3>

            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-xl p-6 text-center shadow-md">
                <p className="text-sm text-neutral-600 uppercase mb-2">Inversion Total</p>
                <p className="text-3xl font-bold text-neutral-800">
                  <AnimatedCounter end={summary.totalYear1Investment} prefix="" />
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 text-center shadow-md">
                <p className="text-sm text-neutral-600 uppercase mb-2">Valor Generado</p>
                <p className="text-3xl font-bold text-green-600">
                  <AnimatedCounter end={summary.totalYear1Value} prefix="" />
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 text-center shadow-md">
                <p className="text-sm text-neutral-600 uppercase mb-2">Beneficio Neto</p>
                <p className="text-3xl font-bold text-primary-600">
                  <AnimatedCounter end={summary.netProfit} prefix="" />
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 text-center shadow-md">
                <p className="text-sm text-neutral-600 uppercase mb-2">Payback</p>
                <p className="text-3xl font-bold text-blue-600">
                  {summary.paybackMonths} meses
                </p>
              </div>
            </div>

            <div className="bg-green-50 rounded-xl p-6 border border-green-200 text-center">
              <p className="text-lg text-neutral-700 mb-2">
                Por cada euro invertido, recuperas
              </p>
              <p className="text-5xl font-bold text-green-600 mb-2">
                {((summary.totalYear1Value / summary.totalYear1Investment)).toFixed(1)}x
              </p>
              <p className="text-green-700">
                en el primer ano
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* Risk-Free Guarantee */}
        <AnimatedSection delay={0.4} className="mb-16">
          <div className="bg-blue-50 rounded-2xl p-8 border border-blue-200">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h4 className="text-xl font-bold text-neutral-900 mb-4">
                  Nuestra Garantia: Sin Riesgo
                </h4>
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <p className="font-semibold text-blue-800 mb-2">Prueba Real</p>
                    <p className="text-neutral-600 text-sm">
                      Empieza solo con el Agente Operaciones. Ves los resultados antes de comprometerte a mas.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-blue-800 mb-2">Decision Informada</p>
                    <p className="text-neutral-600 text-sm">
                      Check-in a los 30 dias con metricas reales. Si no estas satisfecho, paras sin penalizacion.
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold text-blue-800 mb-2">Control Total</p>
                    <p className="text-neutral-600 text-sm">
                      Tu decides el ritmo de expansion. Cada fase es independiente y opcional.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Final CTA */}
        <AnimatedSection delay={0.5}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 rounded-3xl p-12 text-white text-center relative overflow-hidden"
          >
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/3 translate-y-1/3"></div>
            </div>

            <div className="relative z-10">
              <h3 className="text-4xl font-bold mb-4">
                Listo para Transformar Leo Foods?
              </h3>
              <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                La tecnologia esta lista. El momento es ahora. Tu decides.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <motion.a
                  href={`mailto:${contactInfo.email}?subject=Propuesta%20AI%20-%20Leo%20Foods&body=Hola%20${contactInfo.contact},%0A%0AMe%20gustaria%20agendar%20una%20reunion%20para%20discutir%20la%20propuesta%20de%20automatizacion%20AI.`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-primary-700 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Agendar Reunion
                </motion.a>

                <motion.a
                  href="#operations-agent"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary-500 bg-opacity-30 text-white border-2 border-white rounded-xl font-bold text-lg hover:bg-opacity-50 transition-all"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  Ver Calculadoras ROI
                </motion.a>
              </div>

              {/* Contact Info */}
              <div className="bg-white bg-opacity-10 rounded-xl p-6 max-w-md mx-auto">
                <p className="text-primary-100 mb-4">Contacto directo:</p>
                <div className="space-y-2">
                  <p className="font-bold text-xl">{contactInfo.company}</p>
                  <p className="text-primary-100">{contactInfo.contact}</p>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="text-white hover:text-primary-200 transition-colors"
                  >
                    {contactInfo.email}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatedSection>

        {/* Footer Quote */}
        <AnimatedSection delay={0.6} className="mt-16">
          <div className="text-center">
            <blockquote className="text-2xl font-light text-neutral-600 italic max-w-3xl mx-auto">
              "En 5 anos, cada empresa exitosa tendra IA integrada en sus operaciones.
              La pregunta es: seras lider o seguidor?"
            </blockquote>
            <p className="mt-4 text-neutral-500">
              — La oportunidad de ser pionero es ahora
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default NextStepsSection;
