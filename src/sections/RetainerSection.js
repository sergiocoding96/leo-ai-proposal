import React from 'react';
import AnimatedSection from '../components/AnimatedSection';

const RetainerSection = () => {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const responseTimes = [
    { priority: 'Critical (system down)', response: '2 hours', resolution: '4 hours', color: 'red' },
    { priority: 'High priority (function broken)', response: 'Same day', resolution: '24 hours', color: 'orange' },
    { priority: 'Normal', response: '24 hours', resolution: '48 hours', color: 'blue' }
  ];

  const supportExamples = [
    { issue: 'Telegram bot not responding', result: 'Fixed in 90 minutes', icon: '✅' },
    { issue: 'Purchasing alert didn\'t fire', result: 'Root cause found + fixed', icon: '✅' },
    { issue: 'How do I export data?', result: 'Training + documentation', icon: '✅' }
  ];

  const maintenanceActivities = [
    { activity: 'Health monitoring', frequency: '24/7', example: '"API slowdown at 3am, fixed before you woke up"' },
    { activity: 'Data quality audits', frequency: 'Weekly', example: '"Found 3 duplicates, cleaned automatically"' },
    { activity: 'Security updates', frequency: 'As needed', example: '"Critical patch applied - zero downtime"' },
    { activity: 'Performance optimization', frequency: 'Monthly', example: '"Dashboard load: 4 seconds → 1.2 seconds"' },
    { activity: 'Backup verification', frequency: 'Weekly', example: '"All systems backed up, recovery tested"' }
  ];

  const includedImprovements = [
    'New chart types or visualizations',
    'Additional alert configurations',
    'Minor workflow adjustments',
    'New data filters or categories',
    'Interface improvements',
    'Speed optimizations'
  ];

  const recentImprovements = [
    '"Seasonal trends" chart added',
    '"Customer profitability score" created',
    '"Competitor price comparison" built',
    'Pistachio pricing accuracy improved'
  ];

  const consultingTopics = [
    'Identify new automation opportunities',
    'Optimize existing agents',
    'Explore process improvements',
    'Strategic AI integration planning',
    'Quarterly business reviews'
  ];

  const includedVsBillable = [
    { type: 'Bug fixes', included: true },
    { type: 'Support questions', included: true },
    { type: 'Small adjustments (<10 hrs/month)', included: true },
    { type: 'Current system integrations', included: true },
    { type: 'New agents', included: false },
    { type: 'Major new features', included: false, note: '(separate budget)' },
    { type: 'Hardware costs', included: false, note: '(at cost)' }
  ];

  const examplesIncluded = [
    '"Add filter for Restaurant X"',
    '"Adjust currency alert threshold"',
    '"Year-over-year comparison dashboard"',
    '"Integrate with warehouse system"'
  ];

  const examplesBillable = [
    '"Build mobile app" (new project)',
    '"New inventory agent" (new agent)'
  ];

  return (
    <section id="retainer" className="py-24 bg-white">
      <div className="section-container">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-accent-100 text-accent-800 rounded-full text-sm font-semibold mb-6">
            Ongoing Support
          </span>
          <h2 className="section-title">
            <span className="gradient-text-exotic">Complete Coverage</span> - Monthly Support
          </h2>
          <p className="section-subtitle mx-auto">
            A single retainer covering both agents with unlimited support
          </p>
        </AnimatedSection>

        {/* Price Highlight */}
        <AnimatedSection delay={0.1} className="mb-16">
          <div className="bg-gradient-cta rounded-2xl p-8 md:p-12 text-white text-center exotic-card">
            <p className="text-lg mb-2">Monthly Retainer</p>
            <p className="text-4xl font-bold mb-4">To be decided</p>
            <p className="text-white/80">Pricing to be discussed</p>
            <div className="mt-6 inline-block bg-white/20 rounded-lg px-4 py-2">
              <p className="text-sm">This is a negotiation point. Emphasize the unlimited value.</p>
            </div>
          </div>
        </AnimatedSection>

        {/* What's Included Grid */}
        <div className="space-y-12">
          {/* 1. Technical Support */}
          <AnimatedSection delay={0.2}>
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-neutral-100 exotic-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-neutral-900">1. Unlimited Technical Support</h3>
              </div>

              <h4 className="font-semibold text-neutral-700 mb-4">Response Times</h4>
              <div className="overflow-x-auto mb-6">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-neutral-200">
                      <th className="text-left py-2 px-4 text-sm font-semibold text-neutral-600">Priority</th>
                      <th className="text-left py-2 px-4 text-sm font-semibold text-neutral-600">Response</th>
                      <th className="text-left py-2 px-4 text-sm font-semibold text-neutral-600">Resolution</th>
                    </tr>
                  </thead>
                  <tbody>
                    {responseTimes.map((item, index) => (
                      <tr key={index} className="border-b border-neutral-100">
                        <td className="py-3 px-4">
                          <span className={`inline-flex items-center gap-2`}>
                            <span className={`w-2 h-2 rounded-full bg-${item.color}-500`}></span>
                            {item.priority}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-medium">{item.response}</td>
                        <td className="py-3 px-4 font-medium">{item.resolution}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h4 className="font-semibold text-neutral-700 mb-3">Real Examples</h4>
              <div className="space-y-2">
                {supportExamples.map((ex, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                    <span>{ex.icon}</span>
                    <span className="text-neutral-700">"{ex.issue}"</span>
                    <span className="text-green-700 font-medium">→ {ex.result}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* 2. Proactive Maintenance */}
          <AnimatedSection delay={0.3}>
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-neutral-100 exotic-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-neutral-900">2. Proactive Maintenance (24/7)</h3>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-neutral-200">
                      <th className="text-left py-2 px-4 text-sm font-semibold text-neutral-600">Activity</th>
                      <th className="text-left py-2 px-4 text-sm font-semibold text-neutral-600">Frequency</th>
                      <th className="text-left py-2 px-4 text-sm font-semibold text-neutral-600">Example</th>
                    </tr>
                  </thead>
                  <tbody>
                    {maintenanceActivities.map((item, index) => (
                      <tr key={index} className="border-b border-neutral-100">
                        <td className="py-3 px-4 font-medium">{item.activity}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-accent-100 text-accent-700 rounded text-xs font-medium">
                            {item.frequency}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm text-neutral-600 italic">{item.example}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </AnimatedSection>

          {/* 3. Continuous Improvements */}
          <AnimatedSection delay={0.4}>
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-neutral-100 exotic-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-secondary-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-neutral-900">3. Continuous Improvements</h3>
              </div>

              <p className="text-neutral-600 mb-4">Included free (up to 10 hours/month):</p>

              <div className="grid md:grid-cols-2 gap-4 mb-6">
                {includedImprovements.map((item, index) => (
                  <div key={index} className="flex items-center gap-2 text-neutral-700">
                    <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <h4 className="font-semibold text-neutral-700 mb-3">Recent Improvements</h4>
              <div className="flex flex-wrap gap-2">
                {recentImprovements.map((item, index) => (
                  <span key={index} className="px-3 py-1 bg-gradient-to-r from-primary-100 to-secondary-100 text-primary-700 rounded-full text-sm">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* 4. Strategic Consulting */}
          <AnimatedSection delay={0.5}>
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-neutral-100 exotic-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-secondary-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-neutral-900">4. Strategic Consulting</h3>
              </div>

              <div>
                <h4 className="font-semibold text-neutral-700 mb-3">One tech consulting meeting per month:</h4>
                <ul className="space-y-2 mb-6">
                  {consultingTopics.map((topic, index) => (
                    <li key={index} className="flex items-center gap-2 text-neutral-600">
                      <span className="w-1.5 h-1.5 bg-secondary-500 rounded-full"></span>
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 p-4 bg-gradient-to-r from-primary-50 to-secondary-50 border border-primary-200 rounded-lg">
                <p className="text-sm text-primary-800">
                  <strong>Example:</strong> "Q2 Review: 40% of pistachio customers also buy olive oil, but there's no cross-selling.
                  Action: Built automatic cross-sell in procurement agent.
                  Result: €45,000 additional revenue Q3"
                </p>
              </div>
            </div>
          </AnimatedSection>

          {/* 5. Training & Documentation */}
          <AnimatedSection delay={0.6}>
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-neutral-100 exotic-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-accent-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-neutral-900">5. Training & Documentation</h3>
              </div>

              <div className="grid md:grid-cols-5 gap-4">
                {['Employee onboarding', 'Feature updates', 'Best practice workshops', 'Written documentation', 'Video tutorials'].map((item, index) => (
                  <div key={index} className="text-center p-4 bg-gradient-to-r from-accent-50 to-primary-50 rounded-lg">
                    <p className="text-sm text-accent-800 font-medium">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* What's NOT Included */}
        <AnimatedSection delay={0.7} className="mt-12">
          <div className="bg-neutral-50 rounded-2xl p-8 border border-neutral-200 exotic-card">
            <h3 className="text-xl font-bold text-neutral-900 mb-6">Included vs Billable</h3>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Included */}
              <div>
                <h4 className="font-semibold text-green-700 mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  INCLUDED
                </h4>
                <ul className="space-y-2">
                  {includedVsBillable.filter(i => i.included).map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-neutral-700">
                      <span className="text-green-600">✓</span>
                      {item.type}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 p-4 bg-green-50 rounded-lg">
                  <p className="text-xs text-neutral-500 uppercase mb-2">Examples</p>
                  {examplesIncluded.map((ex, i) => (
                    <p key={i} className="text-sm text-green-800">✓ {ex}</p>
                  ))}
                </div>
              </div>

              {/* Billable */}
              <div>
                <h4 className="font-semibold text-red-700 mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  BILLABLE
                </h4>
                <ul className="space-y-2">
                  {includedVsBillable.filter(i => !i.included).map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-neutral-700">
                      <span className="text-red-600">✗</span>
                      {item.type} {item.note && <span className="text-neutral-500 text-sm">{item.note}</span>}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 p-4 bg-red-50 rounded-lg">
                  <p className="text-xs text-neutral-500 uppercase mb-2">Examples</p>
                  {examplesBillable.map((ex, i) => (
                    <p key={i} className="text-sm text-red-800">✗ {ex}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default RetainerSection;
