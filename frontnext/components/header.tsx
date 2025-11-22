"use client"

import Link from "next/link"

export default function Header() {
  return (
    <header className="sticky top-0 z-50 glass-card-dark backdrop-blur-lg border-b border-slate-800/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">K</span>
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="text-sm font-bold text-white">KUZENLER</span>
              <span className="text-xs text-slate-400">TEDARIK</span>
            </div>
          </Link>

          {/* Title */}
          <div className="flex-1 text-center hidden sm:block">
            <h1 className="text-lg font-semibold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Lojistik Takip Sistemi
            </h1>
          </div>

          {/* Wallet Connect Button */}
          <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 text-sm whitespace-nowrap">
            Cüzdan Bağla
          </button>
        </div>
      </div>
    </header>
  )
}
