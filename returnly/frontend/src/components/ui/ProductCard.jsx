import React from 'react'
import { motion } from 'framer-motion'
import { Pencil, Trash2, RotateCcw, CalendarClock, Tag, DollarSign } from 'lucide-react'
import { format, parseISO } from 'date-fns'

export default function ProductCard({ product, onEdit, onDelete, onReturn, index = 0 }) {
  const expiry = product.warrantyExpiryDate ? parseISO(product.warrantyExpiryDate) : null
  const expired = product.warrantyExpired
  const daysLeft = product.daysUntilExpiry
  const expiringSoon = !expired && daysLeft <= 30

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.05, 0.4), duration: 0.35 }}
      whileHover={{ y: -4 }}
      className="glass-card p-5 flex flex-col"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="min-w-0">
          <h3 className="font-bold text-slate-800 dark:text-white truncate">{product.name}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">{product.brand}</p>
        </div>
        <span
          className={`badge shrink-0 ${
            expired
              ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20'
              : expiringSoon
              ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
              : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
          }`}
        >
          {expired ? 'Expired' : expiringSoon ? `${daysLeft}d left` : 'Covered'}
        </span>
      </div>

      <div className="space-y-2 text-sm text-slate-600 dark:text-slate-300 mb-4">
        <div className="flex items-center gap-2">
          <Tag size={14} className="text-slate-400 shrink-0" />
          <span className="truncate">{product.category}</span>
        </div>
        <div className="flex items-center gap-2">
          <DollarSign size={14} className="text-slate-400 shrink-0" />
          <span>${product.price?.toFixed(2)}</span>
        </div>
        <div className="flex items-center gap-2">
          <CalendarClock size={14} className="text-slate-400 shrink-0" />
          <span>{expiry ? `Expires ${format(expiry, 'MMM d, yyyy')}` : 'No warranty'}</span>
        </div>
      </div>

      <div className="mt-auto flex items-center gap-2 pt-3 border-t border-slate-100 dark:border-white/10">
        <button onClick={() => onEdit(product)} className="btn-secondary !px-3 !py-2 flex-1 !text-xs">
          <Pencil size={14} /> Edit
        </button>
        <button onClick={() => onReturn(product)} className="btn-secondary !px-3 !py-2 flex-1 !text-xs">
          <RotateCcw size={14} /> Return
        </button>
        <button onClick={() => onDelete(product)} className="btn-danger !px-3 !py-2 !text-xs">
          <Trash2 size={14} />
        </button>
      </div>
    </motion.div>
  )
}
