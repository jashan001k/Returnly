import React from 'react'
import { useForm } from 'react-hook-form'
import Modal from './Modal'
import { Loader2 } from 'lucide-react'

export default function ReturnRequestModal({ open, onClose, onSubmit, product }) {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm()

  React.useEffect(() => {
    if (open) reset({ type: 'RETURN', reason: '' })
  }, [open, reset])

  const submit = async (data) => {
    await onSubmit(data)
  }

  return (
    <Modal open={open} onClose={onClose} title={`Raise Request — ${product?.name || ''}`} maxWidth="max-w-lg">
      <form onSubmit={handleSubmit(submit)} className="space-y-4">
        <div>
          <label className="label-text">Request type</label>
          <select className="input-field" {...register('type', { required: true })}>
            <option value="RETURN">Return</option>
            <option value="WARRANTY_CLAIM">Warranty Claim</option>
            <option value="EXCHANGE">Exchange</option>
            <option value="REPAIR">Repair</option>
          </select>
        </div>
        <div>
          <label className="label-text">Reason</label>
          <textarea
            rows={4}
            className="input-field resize-none"
            placeholder="Describe the issue with this product…"
            {...register('reason', { required: 'Please describe the reason', minLength: { value: 10, message: 'Please provide a bit more detail' } })}
          />
          {errors.reason && <p className="text-xs text-rose-500 mt-1">{errors.reason.message}</p>}
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
          <button type="submit" disabled={isSubmitting} className="btn-primary">
            {isSubmitting && <Loader2 size={16} className="animate-spin" />}
            Submit Request
          </button>
        </div>
      </form>
    </Modal>
  )
}
