import React, { useEffect, useState, useCallback } from 'react'
import { Plus, Search, Package, ArrowUpDown } from 'lucide-react'
import toast from 'react-hot-toast'
import AppLayout from '../components/layout/AppLayout'
import ProductCard from '../components/ui/ProductCard'
import ProductFormModal from '../components/ui/ProductFormModal'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import ReturnRequestModal from '../components/ui/ReturnRequestModal'
import { SkeletonGrid, SkeletonCard } from '../components/ui/Skeleton'
import EmptyState from '../components/ui/EmptyState'
import Pagination from '../components/ui/Pagination'
import api from '../api/axios'

const SORT_OPTIONS = [
  { value: 'createdAt,desc', label: 'Newest first' },
  { value: 'createdAt,asc', label: 'Oldest first' },
  { value: 'name,asc', label: 'Name (A-Z)' },
  { value: 'name,desc', label: 'Name (Z-A)' },
  { value: 'price,desc', label: 'Price (high to low)' },
  { value: 'price,asc', label: 'Price (low to high)' },
]

export default function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [sort, setSort] = useState('createdAt,desc')

  const [formOpen, setFormOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const [deleteTarget, setDeleteTarget] = useState(null)
  const [returnTarget, setReturnTarget] = useState(null)

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 400)
    return () => clearTimeout(t)
  }, [search])

  const fetchProducts = useCallback(() => {
    setLoading(true)
    const [sortBy, direction] = sort.split(',')
    api.get('/products', { params: { search: debouncedSearch, page, size: 9, sortBy, direction } })
      .then(({ data }) => {
        setProducts(data.content)
        setTotalPages(data.totalPages)
      })
      .catch(() => toast.error('Failed to load products'))
      .finally(() => setLoading(false))
  }, [debouncedSearch, page, sort])

  useEffect(() => { fetchProducts() }, [fetchProducts])
  useEffect(() => { setPage(0) }, [debouncedSearch, sort])

  const openCreate = () => { setEditingProduct(null); setFormOpen(true) }
  const openEdit = (product) => { setEditingProduct(product); setFormOpen(true) }

  const handleSubmit = async (payload) => {
    setSubmitting(true)
    try {
      if (editingProduct) {
        await api.put(`/products/${editingProduct.id}`, payload)
        toast.success('Product updated')
      } else {
        await api.post('/products', payload)
        toast.success('Product registered')
      }
      setFormOpen(false)
      fetchProducts()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async () => {
    try {
      await api.delete(`/products/${deleteTarget.id}`)
      toast.success('Product removed')
      setDeleteTarget(null)
      fetchProducts()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete product')
    }
  }

  const handleReturnSubmit = async ({ reason, type }) => {
    try {
      await api.post('/returns', { productId: returnTarget.id, reason, type })
      toast.success('Return request submitted')
      setReturnTarget(null)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit request')
    }
  }

  return (
    <AppLayout title="My Products">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white">My Products</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Manage your purchases and track warranty coverage</p>
        </div>
        <button onClick={openCreate} className="btn-primary shrink-0">
          <Plus size={18} /> Add Product
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            className="input-field pl-10"
            placeholder="Search by product name…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="relative sm:w-64">
          <ArrowUpDown size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <select className="input-field pl-10" value={sort} onChange={(e) => setSort(e.target.value)}>
            {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      </div>

      {loading ? (
        <SkeletonGrid count={6} Component={SkeletonCard} />
      ) : products.length === 0 ? (
        <EmptyState
          icon={Package}
          title={debouncedSearch ? 'No matching products' : 'No products yet'}
          subtitle={debouncedSearch ? 'Try a different search term.' : 'Register your first product to start tracking its warranty.'}
          action={!debouncedSearch && <button onClick={openCreate} className="btn-primary"><Plus size={16} /> Add Product</button>}
        />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((p, i) => (
              <ProductCard
                key={p.id}
                product={p}
                index={i}
                onEdit={openEdit}
                onDelete={setDeleteTarget}
                onReturn={setReturnTarget}
              />
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </>
      )}

      <ProductFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingProduct}
        submitting={submitting}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Product"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
        confirmLabel="Delete"
      />

      <ReturnRequestModal
        open={!!returnTarget}
        onClose={() => setReturnTarget(null)}
        onSubmit={handleReturnSubmit}
        product={returnTarget}
      />
    </AppLayout>
  )
}
