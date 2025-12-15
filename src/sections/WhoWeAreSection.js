import React from 'react';
import { motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';

const WhoWeAreSection = () => {
  const timeline = [
    {
      years: '2019-2023',
      title: 'International Digital Marketing Agency',
      description: 'Working with companies across Europe and the Americas',
      icon: '🌍'
    },
    {
      years: '2023-2024',
      title: 'Deep Dive into AI Automation',
      description: 'Claude, N8N, Make.com, Google Cloud Platform',
      icon: '🤖'
    },
    {
      years: '2024-2025',
      title: 'Tech Consulting Division',
      description: 'Launch of specialized automation services',
      icon: '🚀'
    }
  ];

  const teamMembers = [
    {
      name: 'Sergio',
      role: 'CEO & Co-founder',
      department: 'Leadership',
      color: 'primary',
      isLeader: true
    },
    {
      name: 'Chelsey',
      role: 'IT Director & Co-founder',
      department: 'Technology',
      color: 'accent',
      isLeader: true
    },
    {
      name: 'Account Executive',
      role: 'Client Relations',
      department: 'Sales',
      color: 'secondary'
    },
    {
      name: 'Marketing Manager',
      role: 'Strategy & Campaigns',
      department: 'Marketing',
      color: 'primary'
    },
    {
      name: 'Software Engineer',
      role: 'Development & Automation',
      department: 'Technology',
      color: 'accent'
    },
    {
      name: 'Web Developer',
      role: 'Frontend & Backend',
      department: 'Technology',
      color: 'accent'
    },
    {
      name: 'Graphic Designer',
      role: 'Visual Design',
      department: 'Creative',
      color: 'secondary'
    },
    {
      name: 'Graphic Designer',
      role: 'Brand & Motion',
      department: 'Creative',
      color: 'secondary'
    },
    {
      name: 'Email Marketing Specialist',
      role: 'Campaigns & Automation',
      department: 'Marketing',
      color: 'primary'
    },
    {
      name: 'Social Media Manager',
      role: 'Content & Community',
      department: 'Marketing',
      color: 'primary'
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      primary: {
        bg: 'bg-primary-50',
        border: 'border-primary-200',
        icon: 'text-primary-600',
        gradient: 'from-primary-500 to-primary-600'
      },
      secondary: {
        bg: 'bg-secondary-50',
        border: 'border-secondary-200',
        icon: 'text-secondary-600',
        gradient: 'from-secondary-500 to-secondary-600'
      },
      accent: {
        bg: 'bg-accent-50',
        border: 'border-accent-200',
        icon: 'text-accent-600',
        gradient: 'from-accent-500 to-accent-600'
      }
    };
    return colors[color] || colors.primary;
  };

  const leaders = teamMembers.filter(m => m.isLeader);
  const team = teamMembers.filter(m => !m.isLeader);

  return (
    <section id="who-we-are" className="py-24 bg-gradient-section">
      <div className="section-container">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary-100 text-primary-800 rounded-full text-sm font-semibold mb-6">
            About Us
          </span>
          <h2 className="section-title">
            Not Consultants. Not Vendors. <span className="gradient-text-exotic">Partners.</span>
          </h2>
        </AnimatedSection>

        {/* Company Evolution Timeline */}
        <AnimatedSection delay={0.2} className="mb-20">
          <div className="bg-white rounded-2xl p-8 border border-neutral-200 shadow-lg exotic-card">
            <h3 className="text-2xl font-bold text-neutral-900 mb-8 text-center">
              Pedicel: 5 Years of Evolution
            </h3>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-primary-300 via-secondary-300 to-accent-300 hidden md:block" />

              <div className="space-y-8 md:space-y-0">
                {timeline.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2, duration: 0.5 }}
                    viewport={{ once: true }}
                    className={`flex flex-col md:flex-row items-center gap-4 md:gap-8 ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      <div className="bg-white rounded-xl p-6 shadow-lg border border-neutral-100 inline-block">
                        <span className="text-3xl mb-2 block">{item.icon}</span>
                        <span className="inline-block px-3 py-1 bg-gradient-to-r from-primary-100 to-secondary-100 text-primary-700 rounded-full text-sm font-semibold mb-2">
                          {item.years}
                        </span>
                        <h4 className="text-lg font-bold text-neutral-900 mb-1">
                          {item.title}
                        </h4>
                        <p className="text-neutral-600 text-sm">{item.description}</p>
                      </div>
                    </div>

                    {/* Center dot */}
                    <div className="w-4 h-4 bg-gradient-to-r from-primary-600 to-accent-600 rounded-full border-4 border-white shadow-lg z-10" />

                    <div className="flex-1 hidden md:block" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Organizational Chart */}
        <AnimatedSection delay={0.3}>
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-neutral-100 exotic-card">
            <h3 className="text-2xl font-bold text-neutral-900 mb-8 text-center">
              Our Team
            </h3>

            {/* Leadership */}
            <div className="mb-12">
              <h4 className="text-center text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-6">
                Leadership
              </h4>
              <div className="flex justify-center gap-8 flex-wrap">
                {leaders.map((member, index) => {
                  const colors = getColorClasses(member.color);
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      viewport={{ once: true }}
                      className="text-center"
                    >
                      <div className={`w-24 h-24 bg-gradient-to-br ${colors.gradient} rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg`}>
                        <span className="text-3xl font-bold text-white">{member.name[0]}</span>
                      </div>
                      <h4 className="text-xl font-bold text-neutral-900">{member.name}</h4>
                      <p className={`${colors.icon} font-medium mb-1`}>{member.role}</p>
                      <p className="text-neutral-500 text-sm">{member.department}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Connecting line */}
            <div className="flex justify-center mb-8">
              <div className="w-0.5 h-8 bg-gradient-to-b from-neutral-300 to-neutral-200"></div>
            </div>

            {/* Team Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {team.map((member, index) => {
                const colors = getColorClasses(member.color);
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + index * 0.05, duration: 0.4 }}
                    viewport={{ once: true }}
                    className={`${colors.bg} rounded-xl p-4 border ${colors.border} text-center`}
                  >
                    <div className={`w-12 h-12 bg-gradient-to-br ${colors.gradient} rounded-full mx-auto mb-3 flex items-center justify-center`}>
                      <span className="text-lg font-bold text-white">{member.name[0]}</span>
                    </div>
                    <h5 className="text-sm font-bold text-neutral-900">{member.name}</h5>
                    <p className="text-xs text-neutral-600">{member.role}</p>
                  </motion.div>
                );
              })}
            </div>

            {/* Team stats */}
            <div className="mt-10 pt-8 border-t border-neutral-200">
              <div className="flex flex-wrap justify-center gap-12">
                <div className="text-center">
                  <p className="text-4xl font-bold gradient-text-exotic">10</p>
                  <p className="text-neutral-600">Professionals</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold gradient-text-exotic">5+</p>
                  <p className="text-neutral-600">Years Experience</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold gradient-text-exotic">2</p>
                  <p className="text-neutral-600">Divisions</p>
                </div>
              </div>
              <p className="text-center text-neutral-500 text-sm mt-4">
                Marketing + Technology - the perfect team for digital transformation
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default WhoWeAreSection;
