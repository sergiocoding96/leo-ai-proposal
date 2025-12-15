import React from 'react';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import AnimatedCounter from '../components/AnimatedCounter';

const PhasedRolloutSection = () => {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const phases = [
    {
      number: 1,
      title: 'Operations Agent',
      when: 'January 2026',
      investment: 13495,
      retainer: null,
      savings: 63240,
      netProfit: 37753,
      payback: 2.6,
      color: 'primary',
      icon: '📊'
    },
    {
      number: 2,
      title: 'Procurement Agent',
      when: 'Q1 2026',
      investment: 34995,
      retainer: 0, // Included in phase 1
      savings: 120000,
      netProfit: 85005,
      payback: 3.5,
      color: 'secondary',
      icon: '🛒'
    }
  ];

  const totals = {
    totalImplementation: 48490,
    yearlyRetainer: 11988,
    totalYear1Cost: 60478,
    totalYear1Value: 183240,
    netYear1Profit: 122762,
    overallPayback: 4.0
  };

  return (
    <section id="phased-rollout" className="py-24 bg-gradient-section">
      <div className="section-container">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-accent-100 text-accent-800 rounded-full text-sm font-semibold mb-6">
            Implementation Plan
          </span>
          <h2 className="section-title">
            Start Small. Prove Value. <span className="gradient-text-exotic">Scale Smart.</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Each agent is independent but more powerful when working together
          </p>
        </AnimatedSection>

        {/* Timeline */}
        <AnimatedSection delay={0.1} className="mb-16">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary-300 via-secondary-300 to-accent-300 hidden md:block" style={{ transform: 'translateY(-50%)' }} />

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {phases.map((phase, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  {/* Phase dot */}
                  <div className={`hidden md:block absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full mb-4 w-8 h-8 bg-${phase.color}-500 rounded-full border-4 border-white shadow-lg z-10`}>
                    <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white font-bold text-xs">
                      {phase.number}
                    </span>
                  </div>

                  <div className={`bg-white rounded-2xl shadow-xl border-2 border-${phase.color}-200 overflow-hidden exotic-card`}>
                    {/* Header */}
                    <div className={`bg-${phase.color}-50 px-6 py-4`}>
                      <div className="flex items-center justify-between mb-2">
                        <span className={`px-3 py-1 bg-${phase.color}-100 text-${phase.color}-800 rounded-full text-xs font-bold`}>
                          PHASE {phase.number}
                        </span>
                        <span className="text-2xl">{phase.icon}</span>
                      </div>
                      <h3 className="text-xl font-bold text-neutral-900">{phase.title}</h3>
                      <p className={`text-${phase.color}-700 font-medium`}>{phase.when}</p>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-4">
                      <div className="flex justify-between items-center py-2 border-b border-neutral-100">
                        <span className="text-neutral-600">Investment</span>
                        <span className="font-bold text-neutral-800">{formatCurrency(phase.investment)}</span>
                      </div>

                      {phase.number === 1 && (
                        <div className="flex justify-between items-center py-2 border-b border-neutral-100">
                          <span className="text-neutral-600">Retainer starts</span>
                          <span className="font-bold text-neutral-800">To be decided</span>
                        </div>
                      )}

                      <div className="flex justify-between items-center py-2 border-b border-neutral-100">
                        <span className="text-neutral-600">Year 1 Savings</span>
                        <span className="font-bold text-green-600">{formatCurrency(phase.savings)}</span>
                      </div>

                      <div className="flex justify-between items-center py-2 border-b border-neutral-100">
                        <span className="text-neutral-600">Net Profit</span>
                        <span className="font-bold text-primary-600">{formatCurrency(phase.netProfit)}</span>
                      </div>

                      <div className={`bg-${phase.color}-50 rounded-lg p-4 text-center`}>
                        <p className="text-sm text-neutral-600 mb-1">Payback</p>
                        <p className={`text-2xl font-bold text-${phase.color}-600`}>
                          {phase.payback} months
                        </p>
                        <span className="text-green-600">✓</span>
                      </div>
                    </div>
                  </div>

                  {/* Arrow between phases */}
                  {index < phases.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-20">
                      <svg className="w-8 h-8 text-neutral-300" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
                      </svg>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Combined Summary */}
        <AnimatedSection delay={0.3} className="mb-16">
          <div className="bg-white rounded-2xl shadow-xl border border-neutral-100 overflow-hidden exotic-card">
            <div className="bg-gradient-cta px-8 py-6">
              <h3 className="text-2xl font-bold text-white text-center">
                Both Agents - Complete System
              </h3>
            </div>

            <div className="p-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="text-center p-6 bg-neutral-50 rounded-xl">
                  <p className="text-sm text-neutral-600 uppercase mb-2">Total Implementation</p>
                  <p className="text-3xl font-bold text-neutral-800">
                    <AnimatedCounter end={totals.totalImplementation} prefix="" />
                  </p>
                </div>

                <div className="text-center p-6 bg-neutral-50 rounded-xl">
                  <p className="text-sm text-neutral-600 uppercase mb-2">Year 1 Retainer</p>
                  <p className="text-3xl font-bold text-neutral-800">
                    {formatCurrency(totals.yearlyRetainer)}
                  </p>
                </div>

                <div className="text-center p-6 bg-red-50 rounded-xl">
                  <p className="text-sm text-neutral-600 uppercase mb-2">Total Year 1 Cost</p>
                  <p className="text-3xl font-bold text-red-600">
                    {formatCurrency(totals.totalYear1Cost)}
                  </p>
                </div>

                <div className="text-center p-6 bg-green-50 rounded-xl">
                  <p className="text-sm text-neutral-600 uppercase mb-2">Total Year 1 Value</p>
                  <p className="text-3xl font-bold text-green-600">
                    {formatCurrency(totals.totalYear1Value)}
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 text-center">
                  <p className="text-lg text-neutral-600 mb-2">Net Year 1 Profit</p>
                  <p className="text-5xl font-bold text-green-600 mb-2">
                    <AnimatedCounter end={totals.netYear1Profit} prefix="" duration={2.5} />
                  </p>
                </div>

                <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-8 text-center">
                  <p className="text-lg text-neutral-600 mb-2">Overall Payback</p>
                  <p className="text-5xl font-bold text-primary-600 mb-2">
                    {totals.overallPayback} months
                  </p>
                  <span className="inline-flex items-center gap-1 text-green-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Less than 4 months
                  </span>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Key Message */}
        <AnimatedSection delay={0.4}>
          <div className="bg-gradient-to-r from-accent-50 via-primary-50 to-secondary-50 rounded-2xl p-8 border border-accent-200 exotic-card">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-accent-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 className="text-xl font-bold text-neutral-900 mb-4">Flexibility Built In</h4>
                <div className="bg-white rounded-lg p-4 border border-accent-200">
                  <p className="text-neutral-700">
                    <strong>After the Operations Agent, if you're not satisfied → Stop, no obligation.</strong>
                  </p>
                  <p className="text-neutral-600 mt-2">
                    Each agent is independent but more powerful when working together.
                  </p>
                </div>

                <div className="mt-6 grid md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-2 text-neutral-600">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    No long-term commitment
                  </div>
                  <div className="flex items-center gap-2 text-neutral-600">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Results before scaling
                  </div>
                  <div className="flex items-center gap-2 text-neutral-600">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Total flexibility
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default PhasedRolloutSection;
