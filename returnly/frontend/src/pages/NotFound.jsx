import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Compass } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="app-bg flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="glass-card p-10 text-center max-w-md relative z-10"
      >
        <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-brand-500/30">
          <Compass size={28} className="text-white" />
        </div>
        <h1 className="text-5xl font-extrabold text-slate-800 dark:text-white mb-2">404</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-6">
          The page you're looking for has wandered off warranty.
        </p>
        <Link to="/dashboard" className="btn-primary inline-flex">
          Back to Dashboard
        </Link>
      </motion.div>
    </div>
  )
}
