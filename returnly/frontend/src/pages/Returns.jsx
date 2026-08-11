import React, { useEffect, useState, useCallback } from 'react'
import { RotateCcw, Filter } from 'lucide-react'
import { format, parseISO } from 'date-fns'
import toast from 'react-hot-toast'
import AppLayout from '../components/layout/AppLayout'
import StatusBadge from '../components/ui/StatusBadge'
import { SkeletonRow } from '../components/ui/Skeleton'
import EmptyState from '../components/ui/EmptyState'
import Pagination from '../components/ui/Pagination'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import api from '../api/axios'

const STATUS_FILTERS = ['', 'PENDING', 'APPROVED', 'REJECTED', 'COMPLETED']

export default function Returns() {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [status, setStatus] = useState('')
  const [cancelTarget, setCancelTarget] = useState(null)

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

  const handleCancel = async () => {
    try {
      await api.delete(`/returns/${cancelTarget.id}`)
      toast.success('Request cancelled')
      setCancelTarget(null)
      fetchRequests()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel request')
    }
  }

  return (
    <AppLayout title="Return Requests">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white">Return Requests</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Track the status of your submitted requests</p>
        </div>
        <div className="relative sm:w-56">
          <Filter size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <select className="input-field pl-10" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All statuses</option>
            {STATUS_FILTERS.filter(Boolean).map((s) => <option key={s} value={s}>{s.charAt(0) + s.slice(1).toLowerCase()}</option>)}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)}
        </div>
      ) : requests.length === 0 ? (
        <EmptyState
          icon={RotateCcw}
          title="No return requests"
          subtitle="Raise a return or warranty claim from the Products page when needed."
        />
      ) : (
        <>
          <div className="space-y-3">
            {requests.map((r) => (
              <div key={r.id} className="glass-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="badge bg-slate-500/10 text-slate-600 dark:text-slate-300 border border-slate-500/20">{r.type?.replace('_', ' ')}</span>
                    <StatusBadge status={r.status} />
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-200 line-clamp-2">{r.reason}</p>
                  <p className="text-xs text-slate-400 mt-1.5">
                    Submitted {r.requestDate ? format(parseISO(r.requestDate), 'MMM d, yyyy · h:mm a') : '—'}
                  </p>
                  {r.adminComment && (
                    <p className="text-xs mt-2 p-2 rounded-lg bg-slate-100/70 dark:bg-white/5 text-slate-500 dark:text-slate-400">
                      <span className="font-semibold">Admin note:</span> {r.adminComment}
                    </p>
                  )}
                </div>
                {r.status === 'PENDING' && (
                  <button onClick={() => setCancelTarget(r)} className="btn-danger shrink-0 !text-xs">Cancel</button>
                )}
              </div>
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </>
      )}

      <ConfirmDialog
        open={!!cancelTarget}
        onClose={() => setCancelTarget(null)}
        onConfirm={handleCancel}
        title="Cancel Request"
        message="Are you sure you want to cancel this return request?"
        confirmLabel="Yes, cancel it"
      />
    </AppLayout>
  )
}
