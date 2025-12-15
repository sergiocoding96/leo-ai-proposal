import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import AnimatedSection from '../components/AnimatedSection';
import AnimatedCounter from '../components/AnimatedCounter';

const HeroSection = () => {
  const [liveCounter, setLiveCounter] = useState(0);
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  // Simulate money lost counter (updates every second)
  useEffect(() => {
    if (inView) {
      // Annual loss of €221,400 / 365 days / 24 hours / 60 minutes / 60 seconds
      const annualLoss = 221400;
      const lossPerSecond = annualLoss / (365 * 24 * 60 * 60);

      // Start from January 1st of current year
      const now = new Date();
      const startOfYear = new Date(now.getFullYear(), 0, 1);
      const secondsElapsed = (now - startOfYear) / 1000;
      const initialLoss = Math.round(secondsElapsed * lossPerSecond);

      setLiveCounter(initialLoss);

      const interval = setInterval(() => {
        setLiveCounter(prev => prev + Math.round(lossPerSecond));
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [inView]);

  const lossData = [
    {
      category: 'Manual Administrative Work',
      value: 23400,
      description: 'Invoice processing, data entry, manual reporting',
      color: '#db2777'
    },
    {
      category: 'Inefficient Operations',
      value: 40000,
      description: 'MD time on operational tasks, lack of BI',
      color: '#f59e0b'
    },
    {
      category: 'Supplier Overpayment',
      value: 120000,
      description: 'Lack of market data, poor timing, no optimized negotiation',
      color: '#06b6d4'
    },
    {
      category: 'Wasted Sales Efforts',
      value: 38000,
      description: 'Unqualified leads, manual research, missed opportunities',
      color: '#8b5cf6'
    }
  ];

  const totalLoss = lossData.reduce((sum, item) => sum + item.value, 0);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-4 rounded-lg shadow-lg border border-neutral-200 max-w-xs">
          <p className="font-semibold text-neutral-900">{data.category}</p>
          <p className="text-2xl font-bold text-primary-600 my-2">
            {formatCurrency(data.value)}
          </p>
          <p className="text-sm text-neutral-600">{data.description}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <section
      id="hero"
      ref={ref}
      className="min-h-screen bg-gradient-hero pt-24 pb-16 flex items-center"
    >
      <div className="section-container">
        <div className="text-center mb-12">
          <AnimatedSection delay={0}>
            <span className="inline-block px-4 py-2 bg-primary-100 text-primary-800 rounded-full text-sm font-semibold mb-6">
              Confidential Proposal for LEO FOODS
            </span>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 mb-6">
              The{' '}
              <span className="gradient-text-exotic">€200,000</span>{' '}
              Question
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <p className="text-xl md:text-2xl text-neutral-700 max-w-3xl mx-auto mb-8">
              Your company is leaving{' '}
              <span className="font-bold text-primary-600">over €200,000</span>{' '}
              on the table every year
            </p>
          </AnimatedSection>
        </div>

        {/* Live Counter */}
        <AnimatedSection delay={0.3} className="mb-16">
          <div className="bg-gradient-to-br from-primary-50 via-secondary-50 to-accent-50 rounded-2xl p-8 md:p-12 border border-primary-200 text-center max-w-2xl mx-auto exotic-card">
            <p className="text-neutral-600 mb-2">Money lost this year to inefficiencies</p>
            <div className="text-4xl md:text-6xl font-bold text-primary-600 tabular-nums">
              {formatCurrency(liveCounter)}
            </div>
            <p className="text-sm text-neutral-500 mt-4 flex items-center justify-center">
              <span className="inline-block w-2 h-2 bg-primary-500 rounded-full animate-pulse mr-2"></span>
              Updating in real time
            </p>
          </div>
        </AnimatedSection>

        {/* Loss Categories */}
        <AnimatedSection delay={0.4}>
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Chart */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-neutral-100 exotic-card">
              <h3 className="text-xl font-bold text-neutral-900 mb-6">
                Annual Loss Breakdown
              </h3>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart
                  data={lossData}
                  layout="vertical"
                  margin={{ top: 10, right: 30, left: 10, bottom: 10 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e9ecef" />
                  <XAxis
                    type="number"
                    tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                    stroke="#6c757d"
                  />
                  <YAxis
                    type="category"
                    dataKey="category"
                    width={180}
                    tick={{ fontSize: 12 }}
                    stroke="#6c757d"
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                    {lossData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>

              <div className="mt-6 pt-6 border-t border-neutral-200">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-neutral-700">
                    Annual Total:
                  </span>
                  <span className="text-3xl font-bold text-primary-600">
                    <AnimatedCounter
                      end={totalLoss}
                      prefix=""
                      suffix=""
                      duration={2}
                    />
                  </span>
                </div>
              </div>
            </div>

            {/* Categories List */}
            <div className="space-y-4">
              {lossData.map((item, index) => (
                <AnimatedSection
                  key={item.category}
                  delay={0.5 + index * 0.1}
                  direction="left"
                >
                  <div className="bg-white rounded-xl p-5 shadow-lg border border-neutral-100 hover:shadow-xl transition-shadow">
                    <div className="flex items-start gap-4">
                      <div
                        className="w-4 h-4 rounded-full mt-1 flex-shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-semibold text-neutral-900">
                            {item.category}
                          </h4>
                          <span className="text-lg font-bold" style={{ color: item.color }}>
                            {formatCurrency(item.value)}
                          </span>
                        </div>
                        <p className="text-sm text-neutral-600">{item.description}</p>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Bottom Message */}
        <AnimatedSection delay={0.9} className="mt-16">
          <div className="text-center max-w-3xl mx-auto">
            <div className="bg-neutral-50 rounded-xl p-6 border border-neutral-200">
              <p className="text-neutral-600 italic">
                "This is not a criticism. These inefficiencies are{' '}
                <span className="font-semibold text-neutral-800">invisible</span> to
                most companies.{' '}
                <span className="font-semibold text-primary-600">Until now.</span>"
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* Scroll indicator */}
        <AnimatedSection delay={1.1} className="mt-12">
          <div className="flex flex-col items-center text-neutral-400">
            <span className="text-sm mb-2">Discover the opportunity</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </motion.div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default HeroSection;
