'use client'

import Section from '@/components/Section'
import { motion } from 'framer-motion'

const experiences = [
  {
    company: 'Spyne.ai',
    role: 'Data Analyst Intern',
    period: 'Jun 2025 – Aug 2025',
    points: [
      'Built CRM automation reducing operational effort by 80%',
      'Data enrichment & dashboard reporting'
    ]
  },
  {
    company: 'NSS BMU',
    role: 'Social Media Lead',
    period: 'Present',
    points: [
      'Led digital outreach & engagement strategy'
    ]
  }
]

export default function Experience() {
  return (
    <Section id="experience">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-4xl font-bold mb-12 text-center">Experience</h2>
        
        <div className="max-w-3xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="border-l-2 border-gray-300 dark:border-gray-700 pl-6 pb-8 last:pb-0"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                    {exp.company}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">{exp.role}</p>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-500 mt-1 sm:mt-0">
                  {exp.period}
                </span>
              </div>
              <ul className="space-y-2 mt-4">
                {exp.points.map((point, idx) => (
                  <li key={idx} className="text-gray-700 dark:text-gray-300 flex items-start">
                    <span className="mr-2">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  )
}
