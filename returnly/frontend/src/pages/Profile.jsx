import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { User as UserIcon, Lock, Save, ShieldCheck } from 'lucide-react'
import AppLayout from '../components/layout/AppLayout'
import { useAuth } from '../context/AuthContext'
import api from '../api/axios'

export default function Profile() {
  const { user, setUser } = useAuth()
  const [saving, setSaving] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues: { name: user?.name || '', password: '' } })

  const onSubmit = async (values) => {
    setSaving(true)
    try {
      const payload = { name: values.name }
      if (values.password) payload.password = values.password
      const { data } = await api.put('/users/me', payload)
      setUser(data)
      localStorage.setItem('returnly_user', JSON.stringify(data))
      toast.success('Profile updated successfully')
      reset({ name: data.name, password: '' })
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update profile')
    } finally {
      setSaving(false)
    }
  }

  return (
    <AppLayout title="My Profile">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="max-w-xl mx-auto"
      >
        <div className="glass-card p-6 sm:p-8 mb-6 flex items-center gap-4">
          <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-brand-500/30">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">{user?.name}</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">{user?.email}</p>
            {user?.role === 'ADMIN' && (
              <span className="badge bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20 mt-2">
                <ShieldCheck size={12} /> Administrator
              </span>
            )}
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="glass-card p-6 sm:p-8 space-y-5">
          <h3 className="text-sm font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Update account details
          </h3>

          <div>
            <label className="label-text">Full name</label>
            <div className="relative">
              <UserIcon size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                className="input-field pl-10"
                {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Too short' } })}
              />
            </div>
            {errors.name && <p className="text-xs text-rose-500 mt-1.5">{errors.name.message}</p>}
          </div>

          <div>
            <label className="label-text">New password (leave blank to keep current)</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                placeholder="••••••••"
                className="input-field pl-10"
                {...register('password', { minLength: { value: 6, message: 'At least 6 characters' } })}
              />
            </div>
            {errors.password && <p className="text-xs text-rose-500 mt-1.5">{errors.password.message}</p>}
          </div>

          <button type="submit" disabled={saving} className="btn-primary w-full">
            <Save size={16} /> {saving ? 'Saving...' : 'Save changes'}
          </button>
        </form>
      </motion.div>
    </AppLayout>
  )
}
