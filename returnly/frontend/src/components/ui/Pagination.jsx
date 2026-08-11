import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i).filter(
    (p) => p === 0 || p === totalPages - 1 || Math.abs(p - page) <= 1
  )

  let lastRendered = -1

  return (
    <div className="flex items-center justify-center gap-1.5 mt-8">
      <button
        onClick={() => onChange(Math.max(0, page - 1))}
        disabled={page === 0}
        className="btn-secondary !px-2.5 !py-2 disabled:opacity-30"
        aria-label="Previous page"
      >
        <ChevronLeft size={16} />
      </button>

      {pages.map((p) => {
        const showEllipsis = p - lastRendered > 1
        lastRendered = p
        return (
          <React.Fragment key={p}>
            {showEllipsis && <span className="px-1.5 text-slate-400 text-sm">…</span>}
            <button
              onClick={() => onChange(p)}
              className={`h-9 w-9 rounded-xl text-sm font-semibold transition-all ${
                p === page
                  ? 'bg-gradient-to-r from-brand-600 to-accent-500 text-white shadow-lg shadow-brand-500/25'
                  : 'bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-white/10'
              }`}
            >
              {p + 1}
            </button>
          </React.Fragment>
        )
      })}

      <button
        onClick={() => onChange(Math.min(totalPages - 1, page + 1))}
        disabled={page === totalPages - 1}
        className="btn-secondary !px-2.5 !py-2 disabled:opacity-30"
        aria-label="Next page"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  )
}
