import React, { useEffect, useState } from 'react'
import { Package, ShieldCheck, AlertTriangle, RotateCcw, Clock } from 'lucide-react'
import AppLayout from '../components/layout/AppLayout'
import StatCard from '../components/ui/StatCard'
import { SkeletonStat } from '../components/ui/Skeleton'
import { StatusPieChart, CategoryBarChart, TrendAreaChart } from '../components/charts/DashboardCharts'
import api from '../api/axios'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'
import { motion } from 'framer-motion'

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const { user, isAdmin } = useAuth()

  useEffect(() => {
    let mounted = true
    setLoading(true)
    api.get('/dashboard/stats')
      .then(({ data }) => { if (mounted) setStats(data) })
      .catch(() => toast.error('Failed to load dashboard statistics'))
      .finally(() => { if (mounted) setLoading(false) })
    return () => { mounted = false }
  }, [])

  return (
    <AppLayout title="Dashboard">
      <div className="mb-7">
        <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white">
          Welcome back, {user?.name?.split(' ')[0]} 👋
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          {isAdmin ? "Here's an overview of all activity across Returnly." : "Here's an overview of your warranties and returns."}
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-7">
        {loading || !stats ? (
          Array.from({ length: 4 }).map((_, i) => <SkeletonStat key={i} />)
        ) : (
          <>
            <StatCard label="Total Products" value={stats.totalProducts} icon={Package} color="brand" delay={0} />
            <StatCard label="Active Warranties" value={stats.activeWarranties} icon={ShieldCheck} color="emerald" delay={0.05} />
            <StatCard label="Expiring Soon" value={stats.expiringSoon} icon={Clock} color="amber" delay={0.1} />
            <StatCard label="Expired" value={stats.expiredWarranties} icon={AlertTriangle} color="rose" delay={0.15} />
          </>
        )}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-7">
        {loading || !stats ? (
          Array.from({ length: 4 }).map((_, i) => <SkeletonStat key={`r-${i}`} />)
        ) : (
          <>
            <StatCard label="Total Requests" value={stats.totalReturnRequests} icon={RotateCcw} color="cyan" delay={0.2} />
            <StatCard label="Pending" value={stats.pendingRequests} icon={Clock} color="amber" delay={0.25} />
            <StatCard label="Approved" value={stats.approvedRequests} icon={ShieldCheck} color="emerald" delay={0.3} />
            <StatCard label="Rejected" value={stats.rejectedRequests} icon={AlertTriangle} color="rose" delay={0.35} />
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-7">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-6">
          <h3 className="font-bold text-slate-800 dark:text-white mb-1">Return Request Status</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Breakdown of all requests by current status</p>
          {loading || !stats ? <div className="skeleton h-64 w-full" /> : <StatusPieChart data={stats.statusBreakdown} />}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="glass-card p-6">
          <h3 className="font-bold text-slate-800 dark:text-white mb-1">Products by Category</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Which categories make up your inventory</p>
          {loading || !stats ? <div className="skeleton h-64 w-full" /> : <CategoryBarChart data={stats.categoryBreakdown} />}
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-6">
        <h3 className="font-bold text-slate-800 dark:text-white mb-1">Registration Trend</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">New products added over the last 6 months</p>
        {loading || !stats ? <div className="skeleton h-60 w-full" /> : <TrendAreaChart data={stats.monthlyTrend} />}
      </motion.div>
    </AppLayout>
  )
}
