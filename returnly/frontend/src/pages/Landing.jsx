import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShieldCheck, Package, RotateCcw, BarChart3, Sparkles, ArrowRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const features = [
  {
    icon: Package,
    title: 'Track every purchase',
    desc: 'Register products with purchase date, retailer and price so nothing slips through the cracks.',
  },
  {
    icon: ShieldCheck,
    title: 'Never miss a warranty',
    desc: 'Automatic warranty expiry calculation with proactive alerts for coverage ending soon.',
  },
  {
    icon: RotateCcw,
    title: 'Streamlined returns',
    desc: 'Raise, track and resolve return or warranty claims with a clear, auditable status flow.',
  },
  {
    icon: BarChart3,
    title: 'Insightful dashboards',
    desc: 'Beautiful charts summarize your coverage, categories and return trends at a glance.',
  },
]

export default function Landing() {
  const { isAuthenticated } = useAuth()

  return (
    <div className="app-bg">
      <nav className="relative z-10 flex items-center justify-between max-w-7xl mx-auto px-6 py-6">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-brand-600 to-accent-500 flex items-center justify-center shadow-lg shadow-brand-500/30">
            <ShieldCheck size={18} className="text-white" />
          </div>
          <span className="font-extrabold text-xl tracking-tight text-slate-800 dark:text-white">Returnly</span>
        </div>
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <Link to="/dashboard" className="btn-primary">Go to Dashboard <ArrowRight size={16} /></Link>
          ) : (
            <>
              <Link to="/login" className="btn-secondary">Sign in</Link>
              <Link to="/register" className="btn-primary">Get started</Link>
            </>
          )}
        </div>
      </nav>

      <section className="relative z-10 max-w-5xl mx-auto px-6 pt-16 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="badge bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20 mb-6">
            <Sparkles size={12} /> Smart warranty tracking, made simple
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-800 dark:text-white leading-tight">
            Never lose track of a<br />
            <span className="bg-gradient-to-r from-brand-600 to-accent-500 bg-clip-text text-transparent">
              warranty again
            </span>
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 mt-6 max-w-2xl mx-auto">
            Returnly centralizes every purchase, warranty and return request in one
            premium dashboard — so you always know what's covered and what needs action.
          </p>
          <div className="flex items-center justify-center gap-4 mt-9">
            <Link to={isAuthenticated ? '/dashboard' : '/register'} className="btn-primary !px-7 !py-3.5 !text-base">
              {isAuthenticated ? 'Open Dashboard' : 'Start free'} <ArrowRight size={18} />
            </Link>
            <Link to="/login" className="btn-secondary !px-7 !py-3.5 !text-base">Sign in</Link>
          </div>
        </motion.div>
      </section>

      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass-card p-6"
            >
              <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-brand-500/10 to-accent-500/10 flex items-center justify-center text-brand-500 mb-4">
                <Icon size={22} />
              </div>
              <h3 className="font-bold text-slate-800 dark:text-white mb-2">{title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="relative z-10 text-center text-sm text-slate-400 pb-10">
        Built with Spring Boot, MongoDB &amp; React · MIT Licensed
      </footer>
    </div>
  )
}
