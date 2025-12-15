import React, { useCallback } from 'react';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import ROICalculator from '../components/ROICalculator';

const ProcurementAgentSection = () => {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const workflowSteps = [
    { step: 1, title: 'Receive quotation', description: 'Basmati 1121, $1,450/ton FOB Karachi', icon: '📥' },
    { step: 2, title: 'Agent verifies market', description: 'Global market: $1,320/ton | Alert: "Quote 9.8% above market"', icon: '🔍', alert: true },
    { step: 3, title: 'Agent drafts emails', description: 'Emails to 6 suppliers: "Based on market data ($1,320/ton FOB), requesting quotation..."', icon: '✉️' },
    { step: 4, title: 'Human approves', description: 'Review and approval in 1 click', icon: '👆' },
    { step: 5, title: 'Agent compares offers', description: 'Supplier A: $1,350 | B: $1,380 | C: $1,330 (Best)', icon: '📊' },
    { step: 6, title: 'Agent drafts counter-offer', description: '"Based on competitive quotations, we would proceed at $1,350/ton..."', icon: '💬' },
    { step: 7, title: 'Close the deal', description: 'Human approves, agent sends, deal closed', icon: '🤝' }
  ];

  const capabilities = [
    {
      title: 'Optimal Buying Windows',
      icon: '📈',
      example: 'Pistachio prices dropping 7% this week + EUR strengthening vs USD. STRONG BUY SIGNAL.',
      result: 'Waiting 10 days to buy olive oil saved €12,000 due to price drop.'
    },
    {
      title: 'Market Intelligence',
      icon: '🌍',
      example: 'Iran sanctions lifted → pistachio surplus expected → prices likely to fall 15-20% in 6 weeks',
      result: 'Delayed purchase → €18,000 saved'
    }
  ];

  const savingsTable = [
    { source: 'Better negotiation', percentage: '3%', impact: 60000 },
    { source: 'Optimal timing', percentage: '1.5%', impact: 30000 },
    { source: 'Supplier switching', percentage: '0.5%', impact: 10000 }
  ];

  const totalSavings = 100000;
  const finalPrice = 34995;

  const quarterlyExample = [
    { month: 'Month 1', action: 'Detected 3 inflated quotations', saved: 11200 },
    { month: 'Month 2', action: 'Delayed olive oil purchase (harvest forecast)', saved: 8500 },
    { month: 'Month 3', action: 'Found Turkish pistachio supplier 6% cheaper', saved: 15000 }
  ];

  const sliders = [
    { key: 'purchasingVolume', label: 'Annual Purchasing Volume', min: 1000000, max: 5000000, step: 100000, format: 'currency' },
    { key: 'savingsPercent', label: 'Detected Savings %', min: 3, max: 8, step: 0.5, format: 'percentage' },
    { key: 'purchasesYear', label: 'Purchases/Year', min: 15, max: 60, format: 'number' }
  ];

  const defaultValues = {
    purchasingVolume: 2500000,
    savingsPercent: 5,
    purchasesYear: 30
  };

  const calculateResults = useCallback((values) => {
    const purchasingSavings = values.purchasingVolume * (values.savingsPercent / 100);
    const annualValue = purchasingSavings;
    const netProfit = annualValue - finalPrice;
    const paybackMonths = (finalPrice / annualValue) * 12;
    const fiveYearProfit = (annualValue * 5) - finalPrice;
    const savingsPerPurchase = annualValue / values.purchasesYear;

    return { annualValue, netProfit, paybackMonths, fiveYearProfit, savingsPerPurchase };
  }, []);

  return (
    <section id="procurement-agent" className="py-24 bg-white">
      <div className="section-container">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-secondary-100 text-secondary-800 rounded-full text-sm font-semibold mb-6">
            Agent 2 of 2
          </span>
          <h2 className="section-title">
            <span className="gradient-text-exotic">Procurement</span> Agent
          </h2>
          <p className="section-subtitle mx-auto">
            Real-time market intelligence for smarter purchasing decisions
          </p>
        </AnimatedSection>

        {/* Workflow Diagram */}
        <AnimatedSection delay={0.1} className="mb-16">
          <h3 className="text-2xl font-bold text-neutral-900 mb-8">Quote Verification + Automated Negotiation</h3>

          <div className="bg-white rounded-2xl shadow-xl border border-neutral-100 p-8 exotic-card">
            <div className="relative">
              {workflowSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  viewport={{ once: true }}
                  className="relative flex items-start gap-4 mb-6 last:mb-0"
                >
                  {/* Connector line */}
                  {index < workflowSteps.length - 1 && (
                    <div className="absolute left-6 top-12 w-0.5 h-full bg-neutral-200" />
                  )}

                  {/* Step number */}
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl flex-shrink-0 ${
                    step.alert ? 'bg-red-100' : 'bg-secondary-100'
                  }`}>
                    {step.icon}
                  </div>

                  <div className="flex-1 pb-6">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold text-neutral-500 uppercase">Step {step.step}</span>
                      {step.alert && (
                        <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded-full text-xs font-medium">
                          Alert
                        </span>
                      )}
                    </div>
                    <h4 className="font-bold text-neutral-900 mb-1">{step.title}</h4>
                    <p className={`text-sm ${step.alert ? 'text-red-700 font-medium' : 'text-neutral-600'}`}>
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Result */}
            <div className="mt-8 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-3">
                <span className="text-2xl">💰</span>
                <div>
                  <p className="font-bold text-green-800">Result:</p>
                  <p className="text-green-700">"€6,800 saved on a single order with 95% automated workflow"</p>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Other Capabilities */}
        <AnimatedSection delay={0.2} className="mb-16">
          <h3 className="text-2xl font-bold text-neutral-900 mb-8">Key Capabilities</h3>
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
                <div className="text-3xl mb-4">{cap.icon}</div>
                <h4 className="text-lg font-bold text-neutral-900 mb-3">{cap.title}</h4>

                <div className="bg-secondary-50 rounded-lg p-3 mb-4">
                  <p className="text-xs text-neutral-500 uppercase mb-1">Example</p>
                  <p className="text-sm text-secondary-800">{cap.example}</p>
                </div>

                <div className="bg-green-50 rounded-lg p-3">
                  <p className="text-xs text-neutral-500 uppercase mb-1">Result</p>
                  <p className="text-sm text-green-800">{cap.result}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>

        {/* Industry Reality */}
        <AnimatedSection delay={0.3} className="mb-16">
          <div className="bg-gradient-to-r from-secondary-50 to-primary-50 rounded-2xl p-8 border border-secondary-200 exotic-card">
            <h4 className="text-lg font-bold text-neutral-900 mb-4">Industry Reality</h4>
            <p className="text-neutral-700 mb-6">
              Mid-sized food importers overpay 5-8% annually due to:
            </p>
            <ul className="grid md:grid-cols-2 gap-3 text-neutral-600">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                Inability to verify quotes against market data
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                Poor timing (buying when prices are at peak)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                Suppliers exploiting information asymmetry
              </li>
            </ul>
          </div>
        </AnimatedSection>

        {/* Savings Table */}
        <AnimatedSection delay={0.4} className="mb-16">
          <h3 className="text-2xl font-bold text-neutral-900 mb-6">The Value</h3>
          <div className="table-container bg-white shadow-lg">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Savings Source</th>
                  <th>% of Purchasing Volume</th>
                  <th className="text-right">Annual Impact</th>
                </tr>
              </thead>
              <tbody>
                {savingsTable.map((row, index) => (
                  <tr key={index}>
                    <td className="font-medium">{row.source}</td>
                    <td className="text-neutral-500">{row.percentage}</td>
                    <td className="text-right font-semibold text-primary-600">
                      {formatCurrency(row.impact)}
                    </td>
                  </tr>
                ))}
                <tr className="bg-secondary-50">
                  <td className="font-bold text-neutral-900">TOTAL (5%)</td>
                  <td></td>
                  <td className="text-right font-bold text-secondary-700 text-lg">
                    {formatCurrency(totalSavings)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </AnimatedSection>

        {/* Quarterly Example */}
        <AnimatedSection delay={0.45} className="mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-neutral-100 exotic-card">
            <h4 className="text-lg font-bold text-neutral-900 mb-6 flex items-center gap-2">
              <svg className="w-6 h-6 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Real World Example - First Quarter
            </h4>

            <div className="space-y-4">
              {quarterlyExample.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-neutral-50 rounded-lg">
                  <div>
                    <span className="font-semibold text-neutral-800">{item.month}: </span>
                    <span className="text-neutral-600">{item.action}</span>
                  </div>
                  <span className="font-bold text-green-600">+{formatCurrency(item.saved)}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-neutral-200 text-center">
              <p className="text-neutral-600">Q1 Total:</p>
              <p className="text-3xl font-bold text-green-600">
                {formatCurrency(quarterlyExample.reduce((sum, i) => sum + i.saved, 0))}
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* ROI Calculator */}
        <AnimatedSection delay={0.5} className="mb-16">
          <ROICalculator
            title="ROI Calculator - Procurement Agent"
            sliders={sliders}
            defaultValues={defaultValues}
            calculateResults={calculateResults}
            investmentAmount={finalPrice}
          />
        </AnimatedSection>

        {/* Investment */}
        <AnimatedSection delay={0.6}>
          <h3 className="text-2xl font-bold text-neutral-900 mb-6">The Investment</h3>
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-neutral-100 exotic-card">
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center py-3 border-b border-neutral-100">
                <span className="text-neutral-600">Market price (annual procurement consulting)</span>
                <span className="font-semibold">{formatCurrency(95000)}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-neutral-100">
                <span className="text-neutral-700 font-medium">Our standard price (50% of value)</span>
                <span className="font-semibold">{formatCurrency(49995)}</span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-green-700">Partner discount (30%)</span>
                <span className="font-semibold text-green-600">-{formatCurrency(14999)}</span>
              </div>
            </div>

            <div className="bg-gradient-cta rounded-xl p-6 text-white">
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold">YOUR PRICE</span>
                <span className="text-4xl font-bold">{formatCurrency(finalPrice)}</span>
              </div>
            </div>

            {/* ROI Summary */}
            <div className="grid md:grid-cols-4 gap-4 mt-8">
              <div className="text-center p-4 bg-neutral-50 rounded-lg">
                <p className="text-sm text-neutral-600">Investment</p>
                <p className="text-xl font-bold text-neutral-800">{formatCurrency(finalPrice)}</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-neutral-600">Year 1 Savings</p>
                <p className="text-xl font-bold text-green-700">{formatCurrency(totalSavings)}</p>
              </div>
              <div className="text-center p-4 bg-accent-50 rounded-lg">
                <p className="text-sm text-neutral-600">Net Profit</p>
                <p className="text-xl font-bold text-accent-700">{formatCurrency(totalSavings - finalPrice)}</p>
              </div>
              <div className="text-center p-4 bg-secondary-50 rounded-lg">
                <p className="text-sm text-neutral-600">Payback</p>
                <p className="text-xl font-bold text-secondary-700">3.5 months</p>
                <span className="text-green-600">✓</span>
              </div>
            </div>

            <div className="mt-6 text-center">
              <p className="text-neutral-600">
                5-year profit: <span className="font-bold text-secondary-700">{formatCurrency(totalSavings * 5 - finalPrice)}</span>
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default ProcurementAgentSection;
