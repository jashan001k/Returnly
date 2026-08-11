import React, { useEffect, useState, useCallback } from 'react'
import { ShieldCheck, Filter, Check, X, PackageCheck } from 'lucide-react'
import { format, parseISO } from 'date-fns'
import toast from 'react-hot-toast'
import AppLayout from '../components/layout/AppLayout'
import StatusBadge from '../components/ui/StatusBadge'
import { SkeletonRow } from '../components/ui/Skeleton'
import EmptyState from '../components/ui/EmptyState'
import Pagination from '../components/ui/Pagination'
import Modal from '../components/ui/Modal'
import api from '../api/axios'

const STATUS_FILTERS = ['PENDING', 'APPROVED', 'REJECTED', 'COMPLETED']

export default function AdminReturns() {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [status, setStatus] = useState('PENDING')
  const [actionTarget, setActionTarget] = useState(null)
  const [actionType, setActionType] = useState(null)
  const [comment, setComment] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const fetchRequests = useCallback(() => {
    setLoading(true)
    api.get('/returns', { params: { status: status || undefined, page, size: 8 } })
      .then(({ data }) => {
        setRequests(data.content)
        setTotalPages(data.totalPages)
      })
      .catch(() => toast.error('Failed to load return requests'))
      .finally(() => setLoading(false))
  }, [status, page])

  useEffect(() => { fetchRequests() }, [fetchRequests])
  useEffect(() => { setPage(0) }, [status])

  const openAction = (request, type) => {
    setActionTarget(request)
    setActionType(type)
    setComment('')
  }

  const submitAction = async () => {
    setSubmitting(true)
    try {
      await api.patch(`/returns/${actionTarget.id}/status`, { status: actionType, adminComment: comment })
      toast.success(`Request marked as ${actionType.toLowerCase()}`)
      setActionTarget(null)
      fetchRequests()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update request')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AppLayout title="Manage Requests">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white flex items-center gap-2.5">
            <ShieldCheck className="text-brand-500" size={26} /> Manage Requests
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Review and resolve return / warranty claim requests</p>
        </div>
        <div className="relative sm:w-56">
          <Filter size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <select className="input-field pl-10" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All statuses</option>
            {STATUS_FILTERS.map((s) => <option key={s} value={s}>{s.charAt(0) + s.slice(1).toLowerCase()}</option>)}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)}
        </div>
      ) : requests.length === 0 ? (
        <EmptyState icon={ShieldCheck} title="No requests here" subtitle="There are no return requests matching this filter." />
      ) : (
        <>
          <div className="space-y-3">
            {requests.map((r) => (
              <div key={r.id} className="glass-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="badge bg-slate-500/10 text-slate-600 dark:text-slate-300 border border-slate-500/20">{r.type?.replace('_', ' ')}</span>
                    <StatusBadge status={r.status} />
                    <span className="text-xs text-slate-400 font-mono">#{r.id?.slice(-6)}</span>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-200 line-clamp-2">{r.reason}</p>
                  <p className="text-xs text-slate-400 mt-1.5">
                    Submitted {r.requestDate ? format(parseISO(r.requestDate), 'MMM d, yyyy · h:mm a') : '—'}
                  </p>
                </div>
                {r.status === 'PENDING' && (
                  <div className="flex gap-2 shrink-0">
                    <button onClick={() => openAction(r, 'APPROVED')} className="btn-secondary !text-xs !text-emerald-600 dark:!text-emerald-400">
                      <Check size={14} /> Approve
                    </button>
                    <button onClick={() => openAction(r, 'REJECTED')} className="btn-danger !text-xs">
                      <X size={14} /> Reject
                    </button>
                  </div>
                )}
                {r.status === 'APPROVED' && (
                  <button onClick={() => openAction(r, 'COMPLETED')} className="btn-secondary shrink-0 !text-xs">
                    <PackageCheck size={14} /> Mark Completed
                  </button>
                )}
              </div>
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </>
      )}

      <Modal open={!!actionTarget} onClose={() => setActionTarget(null)} title={`Confirm: ${actionType || ''}`} maxWidth="max-w-md">
        <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
          You're about to mark this request as <span className="font-semibold">{actionType?.toLowerCase()}</span>. Add an optional note for the customer.
        </p>
        <textarea
          rows={3}
          className="input-field resize-none mb-4"
          placeholder="Optional comment…"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <div className="flex justify-end gap-3">
          <button className="btn-secondary" onClick={() => setActionTarget(null)}>Cancel</button>
          <button className="btn-primary" onClick={submitAction} disabled={submitting}>Confirm</button>
        </div>
      </Modal>
    </AppLayout>
  )
}
