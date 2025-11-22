"use client"
import { useParams } from "next/navigation"
import Header from "@/components/header"
import ProductDetailTimeline from "@/components/product-detail-timeline"

interface Product {
  id: string
  productName: string
  location: string
  status: string
  timestamp: string
}

export default function ProductDetailPage() {
  const params = useParams()
  const productId = params.id as string

  // Mock data - in real app, fetch from API
  const mockProducts: Record<string, Product> = {
    "PRD-001": {
      id: "PRD-001",
      productName: "Elektronik Bileşenler",
      location: "İstanbul Deposu",
      status: "shipped",
      timestamp: "23.11.2025 14:30",
    },
    "PRD-002": {
      id: "PRD-002",
      productName: "Tekstil Ürünleri",
      location: "İzmir Limanı",
      status: "customs",
      timestamp: "23.11.2025 10:15",
    },
  }

  const product = mockProducts[productId] || mockProducts["PRD-001"]

  return (
    <main className="min-h-screen">
      <Header />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ProductDetailTimeline product={product} />
      </section>
    </main>
  )
}
