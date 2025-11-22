"use client"

import { ChevronLeft, Clock, MapPin } from "lucide-react"
import Link from "next/link"

interface TimelineStep {
  status: string
  label: string
  date: string
  location: string
  completed: boolean
  emoji: string
}

interface ProductDetailTimelineProps {
  product: {
    id: string
    productName: string
    location: string
    status: string
    timestamp: string
  }
}

const allSteps: Record<string, TimelineStep[]> = {
  preparing: [
    { status: "preparing", label: "Hazırlanıyor", date: "Bugün", location: "Depo", completed: true, emoji: "📦" },
    { status: "shipped", label: "Yola Çıkacak", date: "Yarın", location: "Transit", completed: false, emoji: "🚚" },
    { status: "customs", label: "Gümrükte", date: "Beklemede", location: "Gümrük", completed: false, emoji: "📋" },
    {
      status: "delivered",
      label: "Teslim Edilecek",
      date: "Belirsiz",
      location: "Hedef",
      completed: false,
      emoji: "✅",
    },
  ],
  shipped: [
    { status: "preparing", label: "Hazırlandı", date: "Dün", location: "Depo", completed: true, emoji: "📦" },
    { status: "shipped", label: "Yola Çıktı", date: "Bugün", location: "Transit", completed: true, emoji: "🚚" },
    { status: "customs", label: "Gümrükte", date: "Yarın", location: "Gümrük", completed: false, emoji: "📋" },
    {
      status: "delivered",
      label: "Teslim Edilecek",
      date: "Beklemede",
      location: "Hedef",
      completed: false,
      emoji: "✅",
    },
  ],
  customs: [
    { status: "preparing", label: "Hazırlandı", date: "2 gün önce", location: "Depo", completed: true, emoji: "📦" },
    { status: "shipped", label: "Yola Çıktı", date: "1 gün önce", location: "Transit", completed: true, emoji: "🚚" },
    { status: "customs", label: "Gümrükte", date: "Bugün", location: "Gümrük", completed: true, emoji: "📋" },
    { status: "delivered", label: "Teslim Edilecek", date: "Yarın", location: "Hedef", completed: false, emoji: "✅" },
  ],
  delivered: [
    { status: "preparing", label: "Hazırlandı", date: "3 gün önce", location: "Depo", completed: true, emoji: "📦" },
    { status: "shipped", label: "Yola Çıktı", date: "2 gün önce", location: "Transit", completed: true, emoji: "🚚" },
    { status: "customs", label: "Gümrükte", date: "1 gün önce", location: "Gümrük", completed: true, emoji: "📋" },
    { status: "delivered", label: "Teslim Edildi", date: "Bugün", location: "Hedef", completed: true, emoji: "✅" },
  ],
}

export default function ProductDetailTimeline({ product }: ProductDetailTimelineProps) {
  const steps = allSteps[product.status] || allSteps.preparing

  return (
    <div>
      {/* Back Button and Title */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium mb-6 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        Geri
      </Link>

      {/* Product Info Header */}
      <div className="glass-card p-8 mb-8">
        <div className="flex items-start gap-6">
          <div className="text-6xl">
            {product.status === "preparing" && "📦"}
            {product.status === "shipped" && "🚚"}
            {product.status === "customs" && "📋"}
            {product.status === "delivered" && "✅"}
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-foreground mb-2">{product.productName}</h1>
            <p className="text-muted-foreground mb-4">{product.id}</p>
            <span
              className={`status-badge ${
                product.status === "preparing"
                  ? "status-preparing"
                  : product.status === "shipped"
                    ? "status-shipped"
                    : product.status === "customs"
                      ? "status-customs"
                      : "status-delivered"
              }`}
            >
              {product.status === "preparing" && "Hazırlanıyor"}
              {product.status === "shipped" && "Yola Çıktı"}
              {product.status === "customs" && "Gümrükte"}
              {product.status === "delivered" && "Teslim Edildi"}
            </span>
          </div>
        </div>
      </div>

      {/* Info Boxes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-2">
            <MapPin className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-foreground">Konum</h3>
          </div>
          <p className="text-muted-foreground">{product.location}</p>
        </div>
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-2">
            <Clock className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-foreground">Son Güncelleme</h3>
          </div>
          <p className="text-muted-foreground">{product.timestamp}</p>
        </div>
      </div>

      {/* Timeline */}
      <div className="glass-card p-8">
        <h3 className="text-xl font-bold mb-8 text-foreground">Takip Geçmişi</h3>

        <div className="space-y-0">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-6">
              {/* Timeline Connector */}
              <div className="flex flex-col items-center gap-2">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                    step.completed
                      ? "bg-gradient-to-br from-emerald-400 to-emerald-600 text-white"
                      : "bg-muted text-muted-foreground border-2 border-muted-foreground"
                  }`}
                >
                  {step.completed ? "✓" : index + 1}
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`w-1 flex-1 min-h-16 ${
                      step.completed ? "bg-gradient-to-b from-emerald-400 to-emerald-200" : "bg-muted"
                    }`}
                  />
                )}
              </div>

              {/* Step Content */}
              <div className={`pb-8 ${index === steps.length - 1 ? "pb-0" : ""}`}>
                <h4
                  className={`text-lg font-semibold mb-1 ${
                    step.completed ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {step.label}
                </h4>
                <div className="flex gap-4 text-sm">
                  <span className={`${step.completed ? "text-muted-foreground" : "text-muted-foreground/70"}`}>
                    {step.date}
                  </span>
                  <span
                    className={`flex items-center gap-1 ${step.completed ? "text-muted-foreground" : "text-muted-foreground/70"}`}
                  >
                    <MapPin className="w-3 h-3" />
                    {step.location}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
