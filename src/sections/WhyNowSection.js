import React from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend
} from 'recharts';
import AnimatedSection from '../components/AnimatedSection';
import AnimatedCounter from '../components/AnimatedCounter';

const WhyNowSection = () => {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const annualSavings = 183240;
  const monthlyCost = 15270;

  const scenarioData = [
    { year: '2026', startNow: 183240, waitYear: 0 },
    { year: '2027', startNow: 366480, waitYear: 183240 },
    { year: '2028', startNow: 549720, waitYear: 366480 }
  ];

  const competitiveGapData = [
    { month: 'Today', adopters: 100, laggards: 100 },
    { month: 'Month 6', adopters: 112, laggards: 98 },
    { month: 'Month 12', adopters: 128, laggards: 95 },
    { month: 'Month 18', adopters: 145, laggards: 90 },
    { month: 'Month 24', adopters: 165, laggards: 85 },
    { month: 'Month 30', adopters: 190, laggards: 78 },
    { month: 'Month 36', adopters: 220, laggards: 70 }
  ];

  const waitingConsequences = [
    'Competitors adopt AI',
    'They become more efficient, faster, smarter',
    'The gap widens every month',
    'First-mover advantage compounds'
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 rounded-lg shadow-lg border border-neutral-200">
          <p className="font-semibold text-neutral-700 mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {formatCurrency(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <section id="why-now" className="py-24 bg-white">
      <div className="section-container">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-red-100 text-red-800 rounded-full text-sm font-semibold mb-6">
            Urgency
          </span>
          <h2 className="section-title">
            The Cost of <span className="text-red-600">Waiting</span>
          </h2>
        </AnimatedSection>

        {/* Two Scenario Comparison */}
        <AnimatedSection delay={0.1} className="mb-16">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Scenario A */}
            <div className="bg-green-50 rounded-2xl p-8 border-2 border-green-300 exotic-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">A</span>
                </div>
                <h3 className="text-xl font-bold text-neutral-900">Start January 2026</h3>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-green-200">
                  <span className="text-neutral-600">2026 Savings</span>
                  <span className="font-bold text-green-700">{formatCurrency(annualSavings)}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-green-200">
                  <span className="text-neutral-600">2027 Savings</span>
                  <span className="font-bold text-green-700">{formatCurrency(annualSavings)}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-green-200">
                  <span className="text-neutral-600">2028 Savings</span>
                  <span className="font-bold text-green-700">{formatCurrency(annualSavings)}</span>
                </div>
                <div className="flex justify-between items-center py-4 bg-green-100 rounded-lg px-4 -mx-4">
                  <span className="font-bold text-neutral-900">3-Year Total</span>
                  <span className="text-2xl font-bold text-green-700">
                    {formatCurrency(annualSavings * 3)}
                  </span>
                </div>
              </div>
            </div>

            {/* Scenario B */}
            <div className="bg-red-50 rounded-2xl p-8 border-2 border-red-300 exotic-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">B</span>
                </div>
                <h3 className="text-xl font-bold text-neutral-900">Wait Until 2027</h3>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-red-200">
                  <span className="text-neutral-600">2026 Savings</span>
                  <span className="font-bold text-red-700">{formatCurrency(0)} <span className="text-sm text-red-500">(you waited)</span></span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-red-200">
                  <span className="text-neutral-600">2027 Savings</span>
                  <span className="font-bold text-green-700">{formatCurrency(annualSavings)}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-red-200">
                  <span className="text-neutral-600">2028 Savings</span>
                  <span className="font-bold text-green-700">{formatCurrency(annualSavings)}</span>
                </div>
                <div className="flex justify-between items-center py-4 bg-red-100 rounded-lg px-4 -mx-4">
                  <span className="font-bold text-neutral-900">3-Year Total</span>
                  <span className="text-2xl font-bold text-red-700">
                    {formatCurrency(annualSavings * 2)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Cost of Waiting */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 text-white text-center exotic-card"
          >
            <p className="text-xl mb-2">Cost of Waiting 1 Year</p>
            <p className="text-6xl font-bold mb-4">
              <AnimatedCounter end={annualSavings} prefix="" duration={2} />
            </p>
            <p className="text-red-200">Money you'll never recover</p>
          </motion.div>
        </AnimatedSection>

        {/* Chart Comparison */}
        <AnimatedSection delay={0.2} className="mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-neutral-100 exotic-card">
            <h3 className="text-xl font-bold text-neutral-900 mb-6 text-center">
              Cumulative Savings: Start Now vs Wait
            </h3>

            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={scenarioData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e9ecef" />
                <XAxis dataKey="year" stroke="#6c757d" />
                <YAxis
                  tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                  stroke="#6c757d"
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="startNow"
                  name="Start January 2026"
                  stroke="#198754"
                  fill="#198754"
                  fillOpacity={0.3}
                  strokeWidth={3}
                />
                <Area
                  type="monotone"
                  dataKey="waitYear"
                  name="Wait Until 2027"
                  stroke="#dc3545"
                  fill="#dc3545"
                  fillOpacity={0.3}
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </AnimatedSection>

        {/* Monthly Loss Counter */}
        <AnimatedSection delay={0.3} className="mb-16">
          <div className="bg-gradient-to-r from-secondary-50 to-primary-50 rounded-2xl p-8 border border-secondary-200 text-center exotic-card">
            <p className="text-lg text-neutral-700 mb-4">
              Every month of delay = money left on the table
            </p>
            <div className="text-5xl font-bold text-secondary-600 mb-2">
              <AnimatedCounter end={monthlyCost} prefix="" duration={2} />
              <span className="text-2xl">/month</span>
            </div>
          </div>
        </AnimatedSection>

        {/* Competitive Risk */}
        <AnimatedSection delay={0.4} className="mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-neutral-100 exotic-card">
            <h3 className="text-xl font-bold text-neutral-900 mb-6">
              Competitive Risk
            </h3>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-red-700 mb-4">While you wait:</h4>
                <ul className="space-y-3">
                  {waitingConsequences.map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.4 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-3 text-neutral-700"
                    >
                      <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-neutral-700 mb-4">
                  Performance Gap (Base Index = 100)
                </h4>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={competitiveGapData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e9ecef" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis domain={[60, 240]} />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="adopters"
                      name="AI Adopters"
                      stroke="#198754"
                      strokeWidth={3}
                      dot={{ fill: '#198754', strokeWidth: 2, r: 4 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="laggards"
                      name="Laggards"
                      stroke="#dc3545"
                      strokeWidth={3}
                      dot={{ fill: '#dc3545', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="mt-8 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center gap-3">
                <svg className="w-6 h-6 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <div>
                  <p className="font-semibold text-red-800">The gap widens exponentially</p>
                  <p className="text-red-700 text-sm">
                    Companies that adopt AI early see 20-30% productivity improvements that compound year over year.
                    Those who wait face an ever-widening gap.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Final Message */}
        <AnimatedSection delay={0.5}>
          <div className="text-center">
            <p className="text-xl text-neutral-700 mb-4">
              The question isn't <em>if</em> to automate with AI...
            </p>
            <p className="text-3xl font-bold gradient-text-exotic">
              It's how much money you'll lose before you start.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default WhyNowSection;
