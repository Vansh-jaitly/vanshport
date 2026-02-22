'use client'

import Section from '@/components/Section'
import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'

interface Project {
  title: string
  tech: string[]
  impact: string[]
  github?: string
  demo?: string
}

const projects: Project[] = [
  {
    title: 'CRM Workflow Automation System',
    tech: ['Python', 'Selenium', 'HubSpot'],
    impact: [
      'Reduced manual work by 80%',
      'Automated CRM updates & data validation',
      'Built production-ready automation pipeline'
    ],
    github: '#',
    demo: '#'
  },
  {
    title: 'Real-Time Production Analytics System',
    tech: ['Python', 'Google AppScript'],
    impact: [
      'Automated hourly production reporting',
      'Built real-time data pipeline',
      'Eliminated manual monitoring'
    ],
    github: '#',
    demo: '#'
  },
  {
    title: 'Melanoma Detection using Deep Learning',
    tech: ['Python', 'ML', 'ISIC Dataset'],
    impact: [
      'Built classification model',
      'Evaluated using ROC-AUC & Accuracy',
      'Image-based automated diagnosis support'
    ],
    github: '#',
    demo: '#'
  },
  {
    title: 'FrameFlow – Scalable Portfolio Platform',
    tech: ['MERN Stack'],
    impact: [
      'Built full-stack system',
      'Dynamic pricing & creator profiles',
      'Backend-driven architecture'
    ],
    github: '#',
    demo: '#'
  }
]

export default function Projects() {
  return (
    <Section id="projects">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-4xl font-bold mb-12 text-center">Projects</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-6 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-accent transition-all duration-300"
            >
              <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100">
                {project.title}
              </h3>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 text-xs bg-accent/10 text-accent rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              <ul className="space-y-2 mb-6">
                {project.impact.map((item, idx) => (
                  <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                    <span className="mr-2">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              
              <div className="flex gap-4">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-accent transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-accent transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Demo
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  )
}
