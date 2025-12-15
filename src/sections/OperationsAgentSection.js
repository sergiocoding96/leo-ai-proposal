import React, { useCallback } from 'react';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import ROICalculator from '../components/ROICalculator';

const OperationsAgentSection = () => {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const features = [
    {
      title: 'Invoice Automation',
      icon: '📄',
      description: 'Supplier sends invoice by email, automatically extracted to database in 30 seconds',
      example: '"Yesterday you received 23 invoices. All processed automatically. Zero errors. Zero human hours."',
      benefits: ['No manual data entry', '100% accuracy', 'Instant processing']
    },
    {
      title: 'Order Management',
      icon: '📦',
      description: 'Restaurant sends order via WhatsApp, Telegram bot captures it, auto-categorized, warehouse alerted',
      example: '"El Lago Restaurant orders 50kg Basmati + 20kg pistachios. Bot confirms stock, calculates margin, adds to delivery route. MD sees notification, doesn\'t touch keyboard."',
      benefits: ['Multi-channel capture', 'Automatic stock verification', 'Route optimization']
    },
    {
      title: 'Business Intelligence On-Demand',
      icon: '📊',
      description: 'MD asks the bot: "What are our most profitable customers this quarter?" - Response in 30 seconds',
      example: '"Top 5 customers by margin, trending products, seasonal patterns - all conversational, no fighting with Excel. Auto-generated graphs and visualizations instantly."',
      benefits: ['Natural language queries', 'AUTO-GENERATED GRAPHS', 'Data-driven decisions'],
      highlight: true
    },
    {
      title: 'Deep Analytics',
      icon: '🔍',
      description: 'Pattern detection, margin alerts, customer behavior insights',
      example: '"Pistachio orders increase 40% every November-December (wedding season). Optimize inventory now."',
      benefits: ['Pattern detection', 'Proactive alerts', 'Demand prediction']
    }
  ];

  const valueTable = [
    { benefit: 'Eliminates admin work', how: '1 FTE @ €23,400/year', annual: 23400 },
    { benefit: 'Frees MD time', how: '7 hrs/week x 52 x €60/hr', annual: 21840 },
    { benefit: 'BI capability', how: 'vs hiring analyst or paying for reports', annual: 10000 },
    { benefit: 'Better decisions', how: 'Margin optimization, inventory reduction', annual: 8000 }
  ];

  const totalValue = valueTable.reduce((sum, item) => sum + item.annual, 0);

  const investmentBreakdown = [
    { item: 'Market price (tech consulting)', amount: 45000, note: 'Custom BI platform + integrations' },
    { item: 'Our standard price', amount: 19286, note: '50% of value' },
    { item: 'Invoice deposit paid', amount: -4500, note: 'Already completed', highlight: true },
    { item: 'Subtotal', amount: 14786, note: '' },
    { item: 'Partner discount (30%)', amount: -1291, note: 'Partnership price', discount: true }
  ];

  const finalPrice = 13495;

  const sliders = [
    { key: 'adminSalary', label: 'Admin FTE Salary', min: 18000, max: 35000, format: 'currency' },
    { key: 'mdHours', label: 'MD Hours Saved/Week', min: 4, max: 15, format: 'number' },
    { key: 'mdRate', label: 'MD Hourly Rate', min: 40, max: 100, format: 'currency' },
    { key: 'biValue', label: 'BI Reports Value', min: 5000, max: 25000, format: 'currency' }
  ];

  const defaultValues = {
    adminSalary: 23400,
    mdHours: 7,
    mdRate: 60,
    biValue: 10000
  };

  const calculateResults = useCallback((values) => {
    const adminSavings = values.adminSalary;
    const mdSavings = values.mdHours * 52 * values.mdRate;
    const biSavings = values.biValue;
    const decisionSavings = 8000;

    const annualValue = adminSavings + mdSavings + biSavings + decisionSavings;
    const netProfit = annualValue - finalPrice;
    const paybackMonths = (finalPrice / annualValue) * 12;
    const fiveYearProfit = (annualValue * 5) - finalPrice;

    return { annualValue, netProfit, paybackMonths, fiveYearProfit };
  }, []);

  return (
    <section id="operations-agent" className="py-24 bg-gradient-section">
      <div className="section-container">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary-100 text-primary-800 rounded-full text-sm font-semibold mb-6">
            Agent 1 of 2
          </span>
          <h2 className="section-title">
            <span className="gradient-text-exotic">Operations</span> Agent
          </h2>
          <p className="section-subtitle mx-auto">
            Invoice Automation + Order Management + Business Intelligence + Analytics
          </p>
        </AnimatedSection>

        {/* What It Does */}
        <AnimatedSection delay={0.1} className="mb-16">
          <h3 className="text-2xl font-bold text-neutral-900 mb-8">What It Does</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className={`bg-white rounded-xl p-6 shadow-lg border ${feature.highlight ? 'border-primary-300 ring-2 ring-primary-100' : 'border-neutral-100'}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{feature.icon}</span>
                  <h4 className="text-lg font-bold text-neutral-900">{feature.title}</h4>
                  {feature.highlight && (
                    <span className="px-2 py-1 bg-primary-100 text-primary-700 text-xs font-bold rounded">KEY FEATURE</span>
                  )}
                </div>
                <p className="text-neutral-600 mb-4">{feature.description}</p>

                <div className={`rounded-lg p-4 mb-4 ${feature.highlight ? 'bg-gradient-to-r from-primary-50 to-secondary-50' : 'bg-primary-50'}`}>
                  <p className="text-sm text-primary-800 italic">{feature.example}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {feature.benefits.map((benefit, i) => (
                    <span
                      key={i}
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        benefit === 'AUTO-GENERATED GRAPHS'
                          ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white'
                          : 'bg-neutral-100 text-neutral-700'
                      }`}
                    >
                      {benefit}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>

        {/* Real World Example */}
        <AnimatedSection delay={0.2} className="mb-16">
          <div className="bg-gradient-to-r from-primary-50 via-secondary-50 to-accent-50 rounded-2xl p-8 border border-primary-200 exotic-card">
            <h4 className="text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Real World Example
            </h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="font-semibold text-neutral-800 mb-2">Current State:</p>
                <ul className="text-neutral-600 space-y-1 text-sm">
                  <li>Admin spends 6 hrs/day on invoices</li>
                  <li>MD spends 1.5 hrs/day on orders</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-primary-700 mb-2">After Automation:</p>
                <ul className="text-neutral-600 space-y-1 text-sm">
                  <li>Admin reassigned to sales support</li>
                  <li>MD spends 15 min/day reviewing summaries</li>
                </ul>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-primary-200">
              <p className="text-lg font-bold text-primary-700">
                Time saved: 7.5 hrs/day x 250 days = 1,875 hours/year (€50,000+ value)
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* Value Table */}
        <AnimatedSection delay={0.3} className="mb-16">
          <h3 className="text-2xl font-bold text-neutral-900 mb-6">The Value</h3>
          <div className="table-container bg-white shadow-lg">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Benefit</th>
                  <th>How It Saves</th>
                  <th className="text-right">Annual Value</th>
                </tr>
              </thead>
              <tbody>
                {valueTable.map((row, index) => (
                  <tr key={index}>
                    <td className="font-medium">{row.benefit}</td>
                    <td className="text-neutral-500">{row.how}</td>
                    <td className="text-right font-semibold text-primary-600">
                      {formatCurrency(row.annual)}
                    </td>
                  </tr>
                ))}
                <tr className="bg-primary-50">
                  <td colSpan="2" className="font-bold text-neutral-900">TOTAL</td>
                  <td className="text-right font-bold text-primary-700 text-lg">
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
            title="ROI Calculator - Operations Agent"
            sliders={sliders}
            defaultValues={defaultValues}
            calculateResults={calculateResults}
            investmentAmount={finalPrice}
          />
        </AnimatedSection>

        {/* Investment Breakdown */}
        <AnimatedSection delay={0.5}>
          <h3 className="text-2xl font-bold text-neutral-900 mb-6">The Investment</h3>
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-neutral-100 exotic-card">
            <div className="space-y-4 mb-8">
              {investmentBreakdown.map((row, index) => (
                <div
                  key={index}
                  className={`flex justify-between items-center py-3 ${
                    index < investmentBreakdown.length - 1 ? 'border-b border-neutral-100' : ''
                  }`}
                >
                  <div>
                    <span className={`font-medium ${row.discount ? 'text-green-700' : 'text-neutral-700'}`}>
                      {row.item}
                    </span>
                    {row.note && (
                      <span className="text-sm text-neutral-500 ml-2">
                        {row.note}
                      </span>
                    )}
                    {row.highlight && (
                      <span className="ml-2 text-green-600">✓</span>
                    )}
                  </div>
                  <span className={`font-semibold ${
                    row.amount < 0 ? 'text-green-600' : 'text-neutral-700'
                  }`}>
                    {row.amount < 0 ? '-' : ''}{formatCurrency(Math.abs(row.amount))}
                  </span>
                </div>
              ))}
            </div>

            {/* Final Price */}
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
                <p className="text-xl font-bold text-green-700">{formatCurrency(totalValue)}</p>
              </div>
              <div className="text-center p-4 bg-accent-50 rounded-lg">
                <p className="text-sm text-neutral-600">Year 1 Net Profit</p>
                <p className="text-xl font-bold text-accent-700">{formatCurrency(totalValue - finalPrice)}</p>
              </div>
              <div className="text-center p-4 bg-primary-50 rounded-lg">
                <p className="text-sm text-neutral-600">Payback</p>
                <p className="text-xl font-bold text-primary-700">2.6 months</p>
                <span className="text-green-600">✓</span>
              </div>
            </div>

            <div className="mt-6 text-center">
              <p className="text-neutral-600">
                5-year profit: <span className="font-bold text-primary-700">{formatCurrency(totalValue * 5 - finalPrice)}</span>
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default OperationsAgentSection;
