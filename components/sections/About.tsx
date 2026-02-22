'use client'

import Section from '@/components/Section'
import { motion } from 'framer-motion'

export default function About() {
  return (
    <Section id="about">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto text-center"
      >
        <h2 className="text-4xl font-bold mb-8">About</h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
          Computer Science student at BML Munjal University. Experience in automation, 
          CRM systems, ML modeling, and data pipelines. Passionate about building systems 
          that reduce manual work and scale operations.
        </p>
      </motion.div>
    </Section>
  )
}
