"use client"

import Link from "next/link"
import { MapPin, Clock, ChevronRight } from "lucide-react"

interface Product {
  id: string
  productName: string
  location: string
  status: string
  timestamp: string
}

interface ProductListProps {
  products: Product[]
}

const statusConfig = {
  preparing: { emoji: "📦", label: "Hazırlanıyor", color: "status-preparing", bgColor: "bg-orange-50" },
  shipped: { emoji: "🚚", label: "Yola Çıktı", color: "status-shipped", bgColor: "bg-blue-50" },
  customs: { emoji: "📋", label: "Gümrükte", color: "status-customs", bgColor: "bg-purple-50" },
  delivered: { emoji: "✅", label: "Teslim Edildi", color: "status-delivered", bgColor: "bg-emerald-50" },
}

export default function ProductList({ products }: ProductListProps) {
  return (
    <div className="glass-card p-6 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-foreground">Sevkiyat Takibi</h2>
        <span className="px-3 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-semibold">
          {products.length}
        </span>
      </div>

      {/* Product List */}
      {products.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
          <div className="text-5xl mb-4">🚚</div>
          <p className="text-muted-foreground font-medium">Henüz ürün eklenmedi</p>
          <p className="text-sm text-muted-foreground mt-1">Sol taraftan ürün ekleyerek başlayın</p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto space-y-3">
          {products.map((product) => {
            const config = statusConfig[product.status as keyof typeof statusConfig]
            return (
              <Link key={product.id} href={`/product/${product.id}`} className="hover-lift group">
                <div
                  className={`${config.bgColor} border border-white/50 rounded-lg p-4 transition-all duration-300 hover:border-primary/30`}
                >
                  {/* Top Row - Icon, Name, Arrow */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="text-3xl">{config.emoji}</div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-foreground truncate">{product.productName}</p>
                        <p className="text-xs text-muted-foreground font-mono">{product.id}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors mt-1" />
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-2 mb-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span className="truncate">{product.location}</span>
                  </div>

                  {/* Status Badge and Time */}
                  <div className="flex items-center justify-between">
                    <span className={`status-badge ${config.color}`}>{config.label}</span>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      <span>{product.timestamp.split(" ")[0]}</span>
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
