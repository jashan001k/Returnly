import React from 'react'

export function SkeletonCard() {
  return (
    <div className="glass-card p-5">
      <div className="skeleton h-32 w-full mb-4" />
      <div className="skeleton h-4 w-3/4 mb-2" />
      <div className="skeleton h-4 w-1/2 mb-4" />
      <div className="flex gap-2">
        <div className="skeleton h-8 w-16" />
        <div className="skeleton h-8 w-16" />
      </div>
    </div>
  )
}

export function SkeletonRow() {
  return (
    <div className="glass-card p-4 flex items-center gap-4">
      <div className="skeleton h-12 w-12 rounded-full shrink-0" />
      <div className="flex-1">
        <div className="skeleton h-4 w-1/3 mb-2" />
        <div className="skeleton h-3 w-1/2" />
      </div>
      <div className="skeleton h-8 w-20" />
    </div>
  )
}

export function SkeletonStat() {
  return (
    <div className="glass-card p-5">
      <div className="skeleton h-3 w-1/2 mb-3" />
      <div className="skeleton h-8 w-2/3" />
    </div>
  )
}

export function SkeletonGrid({ count = 6, Component = SkeletonCard }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <Component key={i} />
      ))}
    </div>
  )
}
