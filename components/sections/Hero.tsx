'use client'

import { motion } from 'framer-motion'
import Button from '@/components/Button'
import Section from '@/components/Section'

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <Section id="hero" className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4">
            Vansh Jaitly
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light text-gray-600 dark:text-gray-400 mb-8">
            Machine Learning & Automation Engineer
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-2xl mx-auto"
        >
          <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-12">
            I build intelligent automation systems and scalable data-driven solutions.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <Button onClick={() => scrollToSection('projects')} variant="primary">
            View Projects
          </Button>
          <Button href="/resume.pdf" variant="outline">
            Download Resume
          </Button>
          <Button onClick={() => scrollToSection('contact')} variant="secondary">
            Contact
          </Button>
        </motion.div>
      </div>
    </Section>
  )
}
