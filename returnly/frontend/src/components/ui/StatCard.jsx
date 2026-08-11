import React from 'react'
import { motion } from 'framer-motion'

export default function StatCard({ label, value, icon: Icon, trend, color = 'brand', delay = 0 }) {
  const colorMap = {
    brand: 'from-brand-500 to-brand-600 text-brand-600 bg-brand-500/10',
    emerald: 'from-emerald-500 to-emerald-600 text-emerald-600 bg-emerald-500/10',
    amber: 'from-amber-500 to-amber-600 text-amber-600 bg-amber-500/10',
    rose: 'from-rose-500 to-rose-600 text-rose-600 bg-rose-500/10',
    cyan: 'from-cyan-500 to-cyan-600 text-cyan-600 bg-cyan-500/10',
  }
  const classes = colorMap[color] || colorMap.brand
  const [gradientClass, , iconBg] = classes.split(' ')

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      whileHover={{ y: -4 }}
      className="glass-card p-5"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1.5">{label}</p>
          <p className="text-3xl font-extrabold text-slate-800 dark:text-white tabular-nums">{value}</p>
          {trend && <p className="text-xs text-slate-400 mt-1.5">{trend}</p>}
        </div>
        <div className={`h-11 w-11 rounded-xl flex items-center justify-center ${iconBg} bg-opacity-15`}>
          <Icon size={20} className={classes.split(' ')[2]} />
        </div>
      </div>
    </motion.div>
  )
}
