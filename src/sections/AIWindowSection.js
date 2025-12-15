import React from 'react';
import { motion } from 'framer-motion';
import {
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Legend,
  ComposedChart
} from 'recharts';
import AnimatedSection from '../components/AnimatedSection';
import AnimatedCounter from '../components/AnimatedCounter';

const AIWindowSection = () => {
  // Technology adoption data showing years to reach 50% enterprise adoption
  const adoptionData = [
    { year: 0, internet: 5, mobile: 8, cloud: 6, ai: 15 },
    { year: 1, internet: 12, mobile: 18, cloud: 14, ai: 35 },
    { year: 2, internet: 22, mobile: 32, cloud: 24, ai: 60 },
    { year: 3, internet: 35, mobile: 48, cloud: 36, ai: 80 },
    { year: 4, internet: 45, mobile: 58, cloud: 48, ai: 92 },
    { year: 5, internet: 55, mobile: 68, cloud: 58, ai: 98 },
    { year: 6, internet: 62, mobile: 75, cloud: 66, ai: 99 },
    { year: 7, internet: 68, mobile: 82, cloud: 74, ai: 100 },
    { year: 8, internet: 74, mobile: 88, cloud: 80, ai: 100 },
    { year: 9, internet: 80, mobile: 92, cloud: 86, ai: 100 },
    { year: 10, internet: 85, mobile: 95, cloud: 90, ai: 100 },
  ];

  const stats = [
    {
      value: 72,
      suffix: '%',
      label: 'Of companies adopting AI see increased productivity',
      source: 'McKinsey 2024'
    },
    {
      value: 40,
      suffix: '%',
      label: 'Gap between leaders and laggards grows each year',
      source: 'Gartner 2024'
    },
    {
      value: 36.6,
      suffix: '%',
      label: 'CAGR of the AI automation market',
      source: 'MarketsandMarkets 2024'
    }
  ];

  const windowProgress = {
    totalMonths: 36,
    elapsedMonths: 24,
    remainingMonths: 12
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 rounded-lg shadow-lg border border-neutral-200">
          <p className="font-semibold text-neutral-700 mb-2">Year {label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}% adoption
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <section id="ai-window" className="py-24 bg-gradient-section">
      <div className="section-container">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-accent-100 text-accent-800 rounded-full text-sm font-semibold mb-6">
            The Opportunity
          </span>
          <h2 className="section-title">
            2024-2026: The <span className="gradient-text-exotic">Greatest Opportunity</span> in History
          </h2>
          <p className="section-subtitle mx-auto">
            We are living through the biggest business transformation since the Internet
          </p>
        </AnimatedSection>

        {/* Adoption Curves Chart */}
        <AnimatedSection delay={0.2} className="mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-neutral-100 exotic-card">
            <h3 className="text-xl font-bold text-neutral-900 mb-2">
              Technology Adoption Speed
            </h3>
            <p className="text-neutral-600 mb-6">
              Percentage of companies adopting each technology since its emergence
            </p>

            <ResponsiveContainer width="100%" height={400}>
              <ComposedChart data={adoptionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e9ecef" />
                <XAxis
                  dataKey="year"
                  stroke="#6c757d"
                  label={{ value: 'Years since launch', position: 'bottom', offset: -5 }}
                />
                <YAxis
                  stroke="#6c757d"
                  label={{ value: '% Adoption', angle: -90, position: 'insideLeft' }}
                  domain={[0, 100]}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <ReferenceLine
                  y={50}
                  stroke="#dc3545"
                  strokeDasharray="5 5"
                  label={{ value: '50% Adoption', position: 'right', fill: '#dc3545' }}
                />

                <Line
                  type="monotone"
                  dataKey="internet"
                  name="Internet (1995-2005)"
                  stroke="#6c757d"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="mobile"
                  name="Mobile (2007-2015)"
                  stroke="#17a2b8"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="cloud"
                  name="Cloud (2010-2020)"
                  stroke="#6f42c1"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="ai"
                  name="AI (2024-2026)"
                  stroke="#198754"
                  strokeWidth={4}
                  dot={{ fill: '#198754', strokeWidth: 2, r: 4 }}
                />
              </ComposedChart>
            </ResponsiveContainer>

            {/* Legend explanation */}
            <div className="grid md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-neutral-200">
              <div className="text-center">
                <div className="w-3 h-3 bg-neutral-500 rounded-full mx-auto mb-2"></div>
                <p className="text-sm font-medium text-neutral-700">Internet</p>
                <p className="text-xs text-neutral-500">10 years to 50%</p>
              </div>
              <div className="text-center">
                <div className="w-3 h-3 bg-cyan-500 rounded-full mx-auto mb-2"></div>
                <p className="text-sm font-medium text-neutral-700">Mobile</p>
                <p className="text-xs text-neutral-500">8 years to 50%</p>
              </div>
              <div className="text-center">
                <div className="w-3 h-3 bg-purple-500 rounded-full mx-auto mb-2"></div>
                <p className="text-sm font-medium text-neutral-700">Cloud</p>
                <p className="text-xs text-neutral-500">10 years to 50%</p>
              </div>
              <div className="text-center">
                <div className="w-3 h-3 bg-green-600 rounded-full mx-auto mb-2"></div>
                <p className="text-sm font-medium text-green-700 font-bold">AI</p>
                <p className="text-xs text-green-600 font-semibold">2-3 years - THE FASTEST</p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Stats Grid */}
        <AnimatedSection delay={0.3} className="mb-16">
          <div className="grid md:grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-lg border border-neutral-100 text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-3">
                  <AnimatedCounter
                    end={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.value % 1 !== 0 ? 1 : 0}
                    duration={2}
                  />
                </div>
                <p className="text-neutral-700 font-medium mb-2">{stat.label}</p>
                <p className="text-xs text-neutral-500">{stat.source}</p>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>

        {/* Key Message */}
        <AnimatedSection delay={0.4} className="mb-16">
          <div className="bg-gradient-cta rounded-2xl p-8 md:p-12 text-white text-center">
            <p className="text-xl md:text-2xl font-light mb-4">
              The winners won't be those with the best AI models.
            </p>
            <p className="text-2xl md:text-3xl font-bold">
              They'll be the ones who integrate AI into their operations FIRST.
            </p>
          </div>
        </AnimatedSection>

        {/* Window Timeline */}
        <AnimatedSection delay={0.5}>
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-neutral-100 exotic-card">
            <h3 className="text-xl font-bold text-neutral-900 mb-6 text-center">
              The Window is 2024-2026. We're in Month 24 of 36.
            </h3>

            {/* Progress Bar */}
            <div className="relative mb-8">
              <div className="h-4 bg-neutral-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(windowProgress.elapsedMonths / windowProgress.totalMonths) * 100}%` }}
                  transition={{ duration: 1.5, delay: 0.2 }}
                  viewport={{ once: true }}
                />
              </div>

              {/* Markers */}
              <div className="flex justify-between mt-2">
                <div className="text-center">
                  <div className="w-3 h-3 bg-primary-600 rounded-full mx-auto mb-1"></div>
                  <p className="text-xs text-neutral-600">Jan 2024</p>
                </div>
                <div className="text-center" style={{ marginLeft: '30%' }}>
                  <motion.div
                    className="w-4 h-4 bg-red-500 rounded-full mx-auto mb-1 border-2 border-white shadow-lg"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                  <p className="text-xs text-red-600 font-bold">NOW</p>
                </div>
                <div className="text-center">
                  <div className="w-3 h-3 bg-neutral-400 rounded-full mx-auto mb-1"></div>
                  <p className="text-xs text-neutral-600">Dec 2026</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-4 bg-primary-50 rounded-xl">
                <p className="text-3xl font-bold text-primary-600">
                  {windowProgress.elapsedMonths}
                </p>
                <p className="text-sm text-neutral-600">Months elapsed</p>
              </div>
              <div className="p-4 bg-red-50 rounded-xl">
                <p className="text-3xl font-bold text-red-600">
                  {windowProgress.remainingMonths}
                </p>
                <p className="text-sm text-neutral-600">Months remaining</p>
              </div>
              <div className="p-4 bg-neutral-100 rounded-xl">
                <p className="text-3xl font-bold text-neutral-700">
                  {Math.round((windowProgress.elapsedMonths / windowProgress.totalMonths) * 100)}%
                </p>
                <p className="text-sm text-neutral-600">Window consumed</p>
              </div>
            </div>

            {/* Warning */}
            <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-3">
              <svg className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div>
                <p className="font-semibold text-yellow-800">Companies that wait until 2027...</p>
                <p className="text-yellow-700 text-sm">
                  Will find themselves competing against businesses that have already optimized costs by 20-30%,
                  improved response times by 50%, and captured market share.
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default AIWindowSection;
