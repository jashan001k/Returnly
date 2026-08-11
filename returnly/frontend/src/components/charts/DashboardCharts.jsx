import React from 'react'
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line, AreaChart, Area,
} from 'recharts'
import { useTheme } from '../../context/ThemeContext'

const COLORS = ['#f59e0b', '#10b981', '#f43f5e', '#0ea5e9']
const GRID_COLORS = { light: '#e2e8f0', dark: '#334155' }
const TEXT_COLORS = { light: '#64748b', dark: '#94a3b8' }

function useChartTheme() {
  const { theme } = useTheme()
  return {
    grid: GRID_COLORS[theme],
    text: TEXT_COLORS[theme],
    tooltipBg: theme === 'dark' ? '#0f172a' : '#ffffff',
    tooltipBorder: theme === 'dark' ? '#334155' : '#e2e8f0',
  }
}

export function StatusPieChart({ data }) {
  const t = useChartTheme()
  const filtered = data.filter((d) => d.value > 0)

  if (filtered.length === 0) {
    return <div className="h-64 flex items-center justify-center text-sm text-slate-400">No return requests yet</div>
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie
          data={filtered}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={95}
          paddingAngle={4}
          cornerRadius={6}
        >
          {filtered.map((entry, index) => (
            <Cell key={entry.name} fill={COLORS[data.findIndex((d) => d.name === entry.name)] || COLORS[index % COLORS.length]} stroke="none" />
          ))}
        </Pie>
        <Tooltip contentStyle={{ background: t.tooltipBg, border: `1px solid ${t.tooltipBorder}`, borderRadius: 12, fontSize: 13 }} />
        <Legend wrapperStyle={{ fontSize: 13, color: t.text }} iconType="circle" />
      </PieChart>
    </ResponsiveContainer>
  )
}

export function CategoryBarChart({ data }) {
  const t = useChartTheme()

  if (!data || data.length === 0) {
    return <div className="h-64 flex items-center justify-center text-sm text-slate-400">No products registered yet</div>
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={t.grid} vertical={false} />
        <XAxis dataKey="name" tick={{ fontSize: 12, fill: t.text }} axisLine={{ stroke: t.grid }} tickLine={false} />
        <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: t.text }} axisLine={{ stroke: t.grid }} tickLine={false} />
        <Tooltip
          cursor={{ fill: 'rgba(99,102,241,0.08)' }}
          contentStyle={{ background: t.tooltipBg, border: `1px solid ${t.tooltipBorder}`, borderRadius: 12, fontSize: 13 }}
        />
        <defs>
          <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <Bar dataKey="value" name="Products" fill="url(#barGradient)" radius={[8, 8, 0, 0]} maxBarSize={48} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function TrendAreaChart({ data }) {
  const t = useChartTheme()

  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6366f1" stopOpacity={0.4} />
            <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke={t.grid} vertical={false} />
        <XAxis dataKey="name" tick={{ fontSize: 12, fill: t.text }} axisLine={{ stroke: t.grid }} tickLine={false} />
        <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: t.text }} axisLine={{ stroke: t.grid }} tickLine={false} />
        <Tooltip contentStyle={{ background: t.tooltipBg, border: `1px solid ${t.tooltipBorder}`, borderRadius: 12, fontSize: 13 }} />
        <Area type="monotone" dataKey="value" name="New Products" stroke="#6366f1" strokeWidth={2.5} fill="url(#areaGradient)" />
      </AreaChart>
    </ResponsiveContainer>
  )
}
