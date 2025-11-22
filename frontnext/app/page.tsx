"use client"

import { useState } from "react"
import { useAuth } from "./contexts/AuthContext"
import LoginScreen from "./components/LoginScreen"
import Header from "@/components/header"
import ProductForm from "@/components/product-form"
import ProductList from "@/components/product-list"

interface Product {
  id: string
  productName: string
  location: string
  status: string
  timestamp: string
}

export default function Home() {
  const { isConnected, user, isLoading } = useAuth();
  const [products, setProducts] = useState<Product[]>([
    {
      id: "PRD-001",
      productName: "Elektronik Bileşenler",
      location: "İstanbul Deposu",
      status: "shipped",
      timestamp: "23.11.2025 14:30",
    },
    {
      id: "PRD-002",
      productName: "Tekstil Ürünleri",
      location: "İzmir Limanı",
      status: "customs",
      timestamp: "23.11.2025 10:15",
    },
  ])

  const handleAddProduct = (newProduct: Product) => {
    setProducts([newProduct, ...products])
  }

  // Giriş yapılmamışsa veya kullanıcı bilgisi yoksa login ekranını göster
  if ((!isConnected || !user) && !isLoading) {
    return <LoginScreen />;
  }

  // Yükleniyor durumu
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">Yükleniyor...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
            Lojistik Takip Sistemi
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Blockchain tabanlı modern takip sistemi ile sevkiyatlarınızı gerçek zamanda takip edin.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left - Product Form (Sticky on Desktop) */}
          <div className="lg:col-span-1 lg:sticky lg:top-24 lg:h-fit">
            <ProductForm onAddProduct={handleAddProduct} />
          </div>

          {/* Right - Product List */}
          <div className="lg:col-span-2">
            <ProductList products={products} />
          </div>
        </div>
      </section>
    </main>
  )
}
