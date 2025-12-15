import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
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

const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value);
};

const ROICalculator = ({
  title,
  sliders,
  calculateResults,
  investmentAmount,
  defaultValues
}) => {
  const [values, setValues] = useState(defaultValues);

  const handleSliderChange = (key, value) => {
    setValues(prev => ({ ...prev, [key]: parseFloat(value) }));
  };

  const resetToDefaults = () => {
    setValues(defaultValues);
  };

  const results = useMemo(() => calculateResults(values), [values, calculateResults]);

  const chartData = [
    { name: 'Investment', value: investmentAmount, color: '#dc3545' },
    { name: 'Year 1 Savings', value: results.annualValue, color: '#198754' },
    { name: 'Net Profit', value: results.netProfit, color: '#0d6efd' }
  ];

  const paybackData = useMemo(() => {
    const months = [];
    for (let i = 0; i <= 12; i++) {
      const monthlyReturn = results.annualValue / 12;
      const cumulative = i === 0 ? -investmentAmount : (monthlyReturn * i) - investmentAmount;
      months.push({
        month: `Month ${i}`,
        value: cumulative,
        isPositive: cumulative >= 0
      });
    }
    return months;
  }, [results.annualValue, investmentAmount]);

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-neutral-200 overflow-hidden">
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 px-6 py-4">
        <h4 className="text-xl font-bold text-white">{title}</h4>
        <p className="text-primary-100 text-sm mt-1">Adjust the values to see your personalized ROI</p>
      </div>

      <div className="p-6">
        {/* Sliders */}
        <div className="space-y-6 mb-8">
          {sliders.map((slider) => (
            <div key={slider.key} className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-neutral-700">
                  {slider.label}
                </label>
                <span className="text-sm font-semibold text-primary-600">
                  {slider.format === 'currency'
                    ? formatCurrency(values[slider.key])
                    : slider.format === 'percentage'
                    ? `${values[slider.key]}%`
                    : values[slider.key]
                  }
                </span>
              </div>
              <input
                type="range"
                min={slider.min}
                max={slider.max}
                step={slider.step || 1}
                value={values[slider.key]}
                onChange={(e) => handleSliderChange(slider.key, e.target.value)}
                className="slider-input"
              />
              <div className="flex justify-between text-xs text-neutral-500">
                <span>
                  {slider.format === 'currency'
                    ? formatCurrency(slider.min)
                    : slider.format === 'percentage'
                    ? `${slider.min}%`
                    : slider.min
                  }
                </span>
                <span>
                  {slider.format === 'currency'
                    ? formatCurrency(slider.max)
                    : slider.format === 'percentage'
                    ? `${slider.max}%`
                    : slider.max
                  }
                </span>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={resetToDefaults}
          className="text-sm text-primary-600 hover:text-primary-700 underline mb-6"
        >
          Reset to default values
        </button>

        {/* Results Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <motion.div
            key={results.annualValue}
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            className="stat-card text-center"
          >
            <p className="text-xs text-neutral-600 uppercase tracking-wide mb-1">Annual Value</p>
            <p className="text-2xl font-bold text-primary-600">
              {formatCurrency(results.annualValue)}
            </p>
          </motion.div>

          <motion.div
            key={results.netProfit}
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            className="stat-card text-center"
          >
            <p className="text-xs text-neutral-600 uppercase tracking-wide mb-1">Year 1 Net Profit</p>
            <p className="text-2xl font-bold text-green-600">
              {formatCurrency(results.netProfit)}
            </p>
          </motion.div>

          <motion.div
            key={results.paybackMonths}
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            className="stat-card text-center"
          >
            <p className="text-xs text-neutral-600 uppercase tracking-wide mb-1">Payback</p>
            <p className="text-2xl font-bold text-blue-600">
              {results.paybackMonths.toFixed(1)} months
            </p>
          </motion.div>

          <motion.div
            key={results.fiveYearProfit}
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            className="stat-card text-center"
          >
            <p className="text-xs text-neutral-600 uppercase tracking-wide mb-1">5-Year Profit</p>
            <p className="text-2xl font-bold text-purple-600">
              {formatCurrency(results.fiveYearProfit)}
            </p>
          </motion.div>
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Comparison Chart */}
          <div>
            <h5 className="text-sm font-semibold text-neutral-700 mb-4">Value Comparison</h5>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={chartData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e9ecef" />
                <XAxis type="number" tickFormatter={(v) => `${(v/1000).toFixed(0)}k`} />
                <YAxis dataKey="name" type="category" width={100} />
                <Tooltip
                  formatter={(value) => [formatCurrency(value), '']}
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e9ecef',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Payback Timeline */}
          <div>
            <h5 className="text-sm font-semibold text-neutral-700 mb-4">Payback Timeline</h5>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={paybackData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e9ecef" />
                <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                <YAxis tickFormatter={(v) => `${(v/1000).toFixed(0)}k`} />
                <Tooltip
                  formatter={(value) => [formatCurrency(value), 'Balance']}
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e9ecef',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {paybackData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.isPositive ? '#198754' : '#dc3545'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Break-even highlight */}
        <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-green-800 font-medium">
              Break-even reached in {results.paybackMonths.toFixed(1)} months
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ROICalculator;
