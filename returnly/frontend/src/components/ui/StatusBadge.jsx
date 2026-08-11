import React from 'react'
import { Clock, CheckCircle2, XCircle, PackageCheck } from 'lucide-react'

const STATUS_MAP = {
  PENDING: {
    label: 'Pending',
    icon: Clock,
    className: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20',
  },
  APPROVED: {
    label: 'Approved',
    icon: CheckCircle2,
    className: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20',
  },
  REJECTED: {
    label: 'Rejected',
    icon: XCircle,
    className: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20',
  },
  COMPLETED: {
    label: 'Completed',
    icon: PackageCheck,
    className: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20',
  },
}

export default function StatusBadge({ status }) {
  const config = STATUS_MAP[status] || STATUS_MAP.PENDING
  const Icon = config.icon
  return (
    <span className={`badge ${config.className}`}>
      <Icon size={12} />
      {config.label}
    </span>
  )
}
