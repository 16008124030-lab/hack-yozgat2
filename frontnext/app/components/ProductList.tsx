"use client";
import React from 'react';
import Link from 'next/link';

interface ProductListProps {
  products: any[];
}

export default function ProductList({ products }: ProductListProps) {
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Yola Çıktı': return 'bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-700 border-blue-300/50 shadow-blue-500/10';
      case 'Hazırlanıyor': return 'bg-gradient-to-r from-amber-50 to-orange-50 text-amber-700 border-amber-300/50 shadow-amber-500/10';
      case 'Teslim Edildi': return 'bg-gradient-to-r from-emerald-50 to-green-50 text-emerald-700 border-emerald-300/50 shadow-emerald-500/10';
      case 'Gümrükte': return 'bg-gradient-to-r from-purple-50 to-indigo-50 text-purple-700 border-purple-300/50 shadow-purple-500/10';
      default: return 'bg-gradient-to-r from-slate-50 to-gray-50 text-slate-600 border-slate-300/50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Yola Çıktı': return '🚚';
      case 'Hazırlanıyor': return '📦';
      case 'Teslim Edildi': return '✅';
      case 'Gümrükte': return '🛃';
      default: return '📍';
    }
  };

  const getStatusGradient = (status: string) => {
    switch (status) {
      case 'Yola Çıktı': return 'from-blue-500 to-cyan-500';
      case 'Hazırlanıyor': return 'from-amber-500 to-orange-500';
      case 'Teslim Edildi': return 'from-emerald-500 to-green-500';
      case 'Gümrükte': return 'from-purple-500 to-indigo-500';
      default: return 'from-slate-400 to-gray-500';
    }
  };

  return (
    <div className="glass-card p-8 h-full min-h-[500px] relative overflow-hidden group">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-2xl -ml-16 -mt-16"></div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Sevkiyat Takibi</h2>
            <p className="text-slate-500 text-sm mt-1 font-medium flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse"></span>
              Blockchain üzerindeki anlık veriler
            </p>
          </div>
          <div className="flex items-center gap-2.5 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg border border-white/30">
            <div className="relative">
              <span className="w-2.5 h-2.5 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse block"></span>
              <span className="absolute inset-0 w-2.5 h-2.5 bg-green-400 rounded-full animate-ping opacity-75"></span>
            </div>
            <span className="text-xs font-bold bg-gradient-to-r from-slate-700 to-slate-600 bg-clip-text text-transparent">Canlı: {products.length}</span>
          </div>
        </div>
        
        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
          {products.length === 0 ? (
             <div className="flex flex-col items-center justify-center py-20 opacity-60">
               <div className="text-7xl mb-6 grayscale float-animation">🚛</div>
               <p className="text-slate-500 font-semibold text-lg">Henüz kayıtlı sevkiyat yok.</p>
               <p className="text-slate-400 text-sm mt-1">Yeni bir ürün ekleyerek başlayın</p>
             </div>
          ) : (
            products.map((item, index) => (
              <Link 
                key={item.id}
                href={`/product/${item.id}`}
                className="block group bg-white/90 backdrop-blur-sm p-6 rounded-2xl border border-white/50 shadow-lg hover:shadow-2xl hover:shadow-purple-500/10 hover:border-purple-300/50 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden cursor-pointer"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* Shimmer effect on hover */}
                <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                
                {/* Left border accent */}
                <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${getStatusGradient(item.status)} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                
                <div className="flex items-start justify-between relative z-10">
                  <div className="flex gap-4 flex-1">
                    {/* Enhanced Icon Box */}
                    <div className={`w-14 h-14 bg-gradient-to-br ${getStatusGradient(item.status)} rounded-2xl flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 relative`}>
                      <div className="absolute inset-0 bg-white/20 rounded-2xl"></div>
                      <span className="relative z-10 drop-shadow-sm">{getStatusIcon(item.status)}</span>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <h3 className="font-black text-slate-800 text-lg group-hover:text-slate-900 transition-colors">{item.name}</h3>
                        <span className="text-[10px] font-mono bg-gradient-to-r from-slate-100 to-slate-50 px-2 py-1 rounded-md text-slate-500 border border-slate-200/50 shadow-sm">ID: {item.id}</span>
                      </div>
                      <p className="text-sm text-slate-600 flex items-center gap-2 mt-2 font-medium">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-purple-500">
                          <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                        </svg>
                        <span>{item.location}</span>
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end gap-2.5 ml-4">
                    <span className={`px-4 py-1.5 rounded-xl text-xs font-bold border shadow-sm ${getStatusColor(item.status)} group-hover:scale-105 transition-transform duration-300`}>
                      {item.status}
                    </span>
                    <span className="text-xs text-slate-400 font-semibold flex items-center gap-1">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-13a.75.75 0 00-1.5 0v5c0 .414.336.75.75.75h4a.75.75 0 000-1.5h-3.25V5z" clipRule="evenodd" />
                      </svg>
                      {item.time}
                    </span>
                  </div>
                  
                  {/* Küçük ok ikonu - Her zaman görünür ve tıklanabilir */}
                  <Link 
                    href={`/product/${item.id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center bg-white/80 hover:bg-white border border-slate-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 hover:scale-110 group/arrow z-20"
                    title="Takip Detaylarını Gör"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-slate-600 group-hover/arrow:text-purple-600 group-hover/arrow:translate-x-0.5 transition-all duration-200">
                      <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}