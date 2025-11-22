"use client"

import type React from "react"

import { useState } from "react"
import { ChevronRight } from "lucide-react"

interface ProductFormProps {
  onAddProduct: (product: any) => void
}

const statuses = [
  { value: "preparing", label: "Hazırlanıyor", emoji: "📦" },
  { value: "shipped", label: "Yola Çıktı", emoji: "🚚" },
  { value: "customs", label: "Gümrükte", emoji: "📋" },
  { value: "delivered", label: "Teslim Edildi", emoji: "✅" },
]

export default function ProductForm({ onAddProduct }: ProductFormProps) {
  const [formData, setFormData] = useState({
    productName: "",
    location: "",
    status: "preparing",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.productName && formData.location) {
      const newProduct = {
        id: `PRD-${Date.now()}`,
        ...formData,
        timestamp: new Date().toLocaleString("tr-TR"),
      }
      onAddProduct(newProduct)
      setFormData({ productName: "", location: "", status: "preparing" })
    }
  }

  return (
    <div className="glass-card p-6">
      <h2 className="text-xl font-bold mb-6 text-foreground">Ürün Ekle</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Product Name */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Ürün Adı</label>
          <input
            type="text"
            placeholder="Ürün adını girin..."
            className="modern-input"
            value={formData.productName}
            onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
          />
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Konum</label>
          <input
            type="text"
            placeholder="Konum girin..."
            className="modern-input"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          />
        </div>

        {/* Status Dropdown */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Durum</label>
          <select
            className="modern-input"
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
          >
            {statuses.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full mt-6 px-4 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:from-purple-700 hover:to-indigo-700"
        >
          Sevkiyat Ekle
          <ChevronRight className="w-4 h-4" />
        </button>
      </form>
    </div>
  )
}
