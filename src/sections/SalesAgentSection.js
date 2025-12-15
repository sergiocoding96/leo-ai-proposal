import React, { useCallback } from 'react';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import ROICalculator from '../components/ROICalculator';

const SalesAgentSection = () => {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const capabilities = [
    {
      title: 'Descubrimiento Inteligente de Leads',
      icon: '🎯',
      description: 'Escanea Google Maps: restaurantes a 50km, cocina internacional',
      filters: ['4+ estrellas', 'Abiertos <18 meses', 'Sin relacion de proveedor'],
      example: '"Encontrados 47 restaurantes indios cualificados en zona Malaga - ninguno es cliente actual."'
    },
    {
      title: 'Inteligencia de Menus',
      icon: '📋',
      description: 'Escanea webs/redes sociales buscando menus, identifica oportunidades',
      example: '"El Curry House tiene 18 platos de arroz en su menu → Prospecto de alto valor para Basmati"',
      subExample: '"Identificados 180.000 euros de ingresos potenciales de 12 restaurantes de cocina persa (usuarios intensivos de pistacho)"'
    },
    {
      title: 'Priorizacion de Ventas',
      icon: '📊',
      description: 'Puntua leads: encaje de menu × ubicacion × tamano × crecimiento',
      example: '"Top 10 prospectos ordenados por probabilidad × tamano del trato = 95.000 euros pipeline"',
      integration: '"Restaurante Y necesita Producto X - tenemos 200kg de sobre-stock, ofrecer 8% descuento"'
    },
    {
      title: 'Outreach Automatizado',
      icon: '✉️',
      description: 'Genera pitches personalizados, crea tablas comparativas, redacta emails',
      example: '"Equipo de ventas dedica 60% menos tiempo investigando, 60% mas tiempo vendiendo"'
    }
  ];

  const valueTable = [
    {
      benefit: 'Eficiencia comercial',
      calculation: '2 comerciales @ 23.400 euros cada uno\nDesperdicio reducido 25% → 8% = 17% ganancia',
      annual: 7956
    },
    {
      benefit: 'Crecimiento ingresos',
      calculation: '5% aumento sobre 5M euros @ 12% margen',
      annual: 30000
    },
    {
      benefit: 'Ciclos mas rapidos',
      calculation: 'Tasa cierre mejorada 15-20%',
      annual: 8000
    }
  ];

  const totalValue = valueTable.reduce((sum, item) => sum + item.annual, 0);
  const finalPrice = 13995;

  const beforeAfter = {
    before: {
      calls: 40,
      convert: 5,
      newCustomers: 2
    },
    after: {
      calls: 30,
      convert: 12,
      newCustomers: 4
    }
  };

  const sliders = [
    { key: 'salesTeamCost', label: 'Coste equipo comercial', min: 30000, max: 80000, step: 1000, format: 'currency' },
    { key: 'currentWaste', label: 'Desperdicio actual %', min: 15, max: 40, format: 'percentage' },
    { key: 'revenueIncrease', label: 'Incremento ingresos %', min: 3, max: 10, step: 0.5, format: 'percentage' },
    { key: 'currentRevenue', label: 'Ingresos actuales', min: 2000000, max: 10000000, step: 500000, format: 'currency' },
    { key: 'profitMargin', label: 'Margen beneficio %', min: 8, max: 20, format: 'percentage' }
  ];

  const defaultValues = {
    salesTeamCost: 46800,
    currentWaste: 25,
    revenueIncrease: 5,
    currentRevenue: 5000000,
    profitMargin: 12
  };

  const calculateResults = useCallback((values) => {
    const wasteReduction = (values.currentWaste - 8) / 100;
    const efficiencySavings = values.salesTeamCost * wasteReduction;
    const revenueGrowth = values.currentRevenue * (values.revenueIncrease / 100) * (values.profitMargin / 100);

    const annualValue = efficiencySavings + revenueGrowth + 8000;
    const netProfit = annualValue - finalPrice;
    const paybackMonths = (finalPrice / annualValue) * 12;
    const fiveYearProfit = (annualValue * 5) - finalPrice;

    return { annualValue, netProfit, paybackMonths, fiveYearProfit, efficiencySavings, revenueGrowth };
  }, []);

  return (
    <section id="sales-agent" className="py-24 bg-gradient-section">
      <div className="section-container">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-semibold mb-6">
            Agente 3 de 3
          </span>
          <h2 className="section-title">
            Agente de <span className="text-purple-600">Ventas</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Descubrimiento inteligente de leads y priorizacion de oportunidades
          </p>
        </AnimatedSection>

        {/* Capabilities */}
        <AnimatedSection delay={0.1} className="mb-16">
          <h3 className="text-2xl font-bold text-neutral-900 mb-8">Que Hace</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {capabilities.map((cap, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-lg border border-neutral-100"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{cap.icon}</span>
                  <h4 className="text-lg font-bold text-neutral-900">{cap.title}</h4>
                </div>
                <p className="text-neutral-600 mb-4">{cap.description}</p>

                {cap.filters && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {cap.filters.map((filter, i) => (
                      <span key={i} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                        {filter}
                      </span>
                    ))}
                  </div>
                )}

                <div className="bg-purple-50 rounded-lg p-4 mb-3">
                  <p className="text-sm text-purple-800 italic">{cap.example}</p>
                </div>

                {cap.subExample && (
                  <div className="bg-green-50 rounded-lg p-4 mb-3">
                    <p className="text-sm text-green-800 italic">{cap.subExample}</p>
                  </div>
                )}

                {cap.integration && (
                  <div className="bg-blue-50 rounded-lg p-4">
                    <p className="text-xs text-blue-600 uppercase mb-1">Integracion inteligente</p>
                    <p className="text-sm text-blue-800 italic">{cap.integration}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </AnimatedSection>

        {/* Before/After Comparison */}
        <AnimatedSection delay={0.2} className="mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-neutral-100">
            <h4 className="text-lg font-bold text-neutral-900 mb-6 text-center">
              Transformacion del Equipo Comercial
            </h4>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Before */}
              <div className="bg-neutral-50 rounded-xl p-6">
                <h5 className="font-bold text-neutral-700 mb-4 flex items-center gap-2">
                  <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                  ANTES
                </h5>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-600">Llamadas/semana</span>
                    <span className="text-xl font-bold text-neutral-800">{beforeAfter.before.calls}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-600">Tasa conversion</span>
                    <span className="text-xl font-bold text-neutral-800">{beforeAfter.before.convert}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-600">Nuevos clientes/mes</span>
                    <span className="text-xl font-bold text-neutral-800">{beforeAfter.before.newCustomers}</span>
                  </div>
                </div>
              </div>

              {/* After */}
              <div className="bg-green-50 rounded-xl p-6">
                <h5 className="font-bold text-green-700 mb-4 flex items-center gap-2">
                  <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                  DESPUES
                </h5>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-600">Llamadas/semana</span>
                    <span className="text-xl font-bold text-green-700">
                      {beforeAfter.after.calls}
                      <span className="text-sm text-green-600 ml-2">(mejor segmentadas)</span>
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-600">Tasa conversion</span>
                    <span className="text-xl font-bold text-green-700">
                      {beforeAfter.after.convert}%
                      <span className="text-sm text-green-600 ml-2">(+140%)</span>
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-600">Nuevos clientes/mes</span>
                    <span className="text-xl font-bold text-green-700">
                      {beforeAfter.after.newCustomers}
                      <span className="text-sm text-green-600 ml-2">(2x)</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 bg-purple-50 border border-purple-200 rounded-lg text-center">
              <p className="text-lg font-bold text-purple-800">
                Resultado: 2x captacion de clientes con menos esfuerzo
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* Value Table */}
        <AnimatedSection delay={0.3} className="mb-16">
          <h3 className="text-2xl font-bold text-neutral-900 mb-6">El Valor</h3>
          <div className="table-container bg-white shadow-lg">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Beneficio</th>
                  <th>Calculo</th>
                  <th className="text-right">Valor Anual</th>
                </tr>
              </thead>
              <tbody>
                {valueTable.map((row, index) => (
                  <tr key={index}>
                    <td className="font-medium">{row.benefit}</td>
                    <td className="text-neutral-500 whitespace-pre-line text-xs">{row.calculation}</td>
                    <td className="text-right font-semibold text-primary-600">
                      {formatCurrency(row.annual)}
                    </td>
                  </tr>
                ))}
                <tr className="bg-purple-50">
                  <td colSpan="2" className="font-bold text-neutral-900">TOTAL</td>
                  <td className="text-right font-bold text-purple-700 text-lg">
                    {formatCurrency(totalValue)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </AnimatedSection>

        {/* ROI Calculator */}
        <AnimatedSection delay={0.4} className="mb-16">
          <ROICalculator
            title="Calculadora ROI - Agente Ventas"
            sliders={sliders}
            defaultValues={defaultValues}
            calculateResults={calculateResults}
            investmentAmount={finalPrice}
          />
        </AnimatedSection>

        {/* Investment */}
        <AnimatedSection delay={0.5}>
          <h3 className="text-2xl font-bold text-neutral-900 mb-6">La Inversion</h3>
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-neutral-100">
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center py-3 border-b border-neutral-100">
                <span className="text-neutral-600">Precio mercado (CRM + lead discovery + automatizacion)</span>
                <span className="font-semibold">{formatCurrency(32000)}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-neutral-100">
                <span className="text-neutral-700 font-medium">Nuestro precio estandar (50% del valor)</span>
                <span className="font-semibold">{formatCurrency(19995)}</span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-green-700">Descuento amigo (30%)</span>
                <span className="font-semibold text-green-600">-{formatCurrency(5999)}</span>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white">
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold">TU PRECIO</span>
                <span className="text-4xl font-bold">{formatCurrency(finalPrice)}</span>
              </div>
            </div>

            {/* ROI Summary */}
            <div className="grid md:grid-cols-4 gap-4 mt-8">
              <div className="text-center p-4 bg-neutral-50 rounded-lg">
                <p className="text-sm text-neutral-600">Inversion</p>
                <p className="text-xl font-bold text-neutral-800">{formatCurrency(finalPrice)}</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-neutral-600">Valor Ano 1</p>
                <p className="text-xl font-bold text-green-700">{formatCurrency(totalValue)}</p>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-neutral-600">Beneficio Neto</p>
                <p className="text-xl font-bold text-blue-700">{formatCurrency(totalValue - finalPrice)}</p>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <p className="text-sm text-neutral-600">Payback</p>
                <p className="text-xl font-bold text-purple-700">3.7 meses</p>
                <span className="text-green-600">✓</span>
              </div>
            </div>

            <div className="mt-6 text-center">
              <p className="text-neutral-600">
                Beneficio a 5 anos: <span className="font-bold text-purple-700">{formatCurrency(totalValue * 5 - finalPrice)}</span>
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default SalesAgentSection;
