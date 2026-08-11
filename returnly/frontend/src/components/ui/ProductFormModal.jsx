import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import Modal from './Modal'
import { Loader2 } from 'lucide-react'

const CATEGORIES = ['Electronics', 'Appliances', 'Furniture', 'Automotive', 'Sports & Outdoors', 'Home & Garden', 'Clothing', 'Other']

export default function ProductFormModal({ open, onClose, onSubmit, initialData, submitting }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  useEffect(() => {
    if (open) {
      reset(initialData ? {
        ...initialData,
        purchaseDate: initialData.purchaseDate?.slice(0, 10),
      } : {
        name: '', category: '', brand: '', price: '', imageUrl: '',
        purchaseDate: new Date().toISOString().slice(0, 10),
        warrantyPeriodMonths: 12, retailer: '', notes: '',
      })
    }
  }, [open, initialData, reset])

  const submit = (data) => {
    onSubmit({
      ...data,
      price: parseFloat(data.price),
      warrantyPeriodMonths: parseInt(data.warrantyPeriodMonths, 10),
    })
  }

  return (
    <Modal open={open} onClose={onClose} title={initialData ? 'Edit Product' : 'Register New Product'} maxWidth="max-w-2xl">
      <form onSubmit={handleSubmit(submit)} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label-text">Product name</label>
            <input className="input-field" placeholder="MacBook Pro 16&quot;" {...register('name', { required: 'Product name is required' })} />
            {errors.name && <p className="text-xs text-rose-500 mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="label-text">Brand</label>
            <input className="input-field" placeholder="Apple" {...register('brand', { required: 'Brand is required' })} />
            {errors.brand && <p className="text-xs text-rose-500 mt-1">{errors.brand.message}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label-text">Category</label>
            <select className="input-field" {...register('category', { required: 'Category is required' })}>
              <option value="">Select category</option>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            {errors.category && <p className="text-xs text-rose-500 mt-1">{errors.category.message}</p>}
          </div>
          <div>
            <label className="label-text">Price ($)</label>
            <input type="number" step="0.01" className="input-field" placeholder="1999.99"
              {...register('price', { required: 'Price is required', min: { value: 0.01, message: 'Price must be positive' } })} />
            {errors.price && <p className="text-xs text-rose-500 mt-1">{errors.price.message}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label-text">Purchase date</label>
            <input type="date" className="input-field" max={new Date().toISOString().slice(0, 10)}
              {...register('purchaseDate', { required: 'Purchase date is required' })} />
            {errors.purchaseDate && <p className="text-xs text-rose-500 mt-1">{errors.purchaseDate.message}</p>}
          </div>
          <div>
            <label className="label-text">Warranty period (months)</label>
            <input type="number" className="input-field" placeholder="12"
              {...register('warrantyPeriodMonths', { required: 'Warranty period is required', min: { value: 0, message: 'Cannot be negative' } })} />
            {errors.warrantyPeriodMonths && <p className="text-xs text-rose-500 mt-1">{errors.warrantyPeriodMonths.message}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label-text">Retailer (optional)</label>
            <input className="input-field" placeholder="Best Buy" {...register('retailer')} />
          </div>
          <div>
            <label className="label-text">Image URL (optional)</label>
            <input className="input-field" placeholder="https://…" {...register('imageUrl')} />
          </div>
        </div>

        <div>
          <label className="label-text">Notes (optional)</label>
          <textarea rows={3} className="input-field resize-none" placeholder="Serial number, purchase location, etc." {...register('notes')} />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
          <button type="submit" disabled={submitting} className="btn-primary">
            {submitting && <Loader2 size={16} className="animate-spin" />}
            {initialData ? 'Save changes' : 'Register product'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
