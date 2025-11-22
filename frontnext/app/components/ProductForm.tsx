"use client";
import React, { useState } from 'react';

export default function ProductForm({ onAdd }: { onAdd: (product: any) => void }) {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [status, setStatus] = useState('Hazırlanıyor');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !location) return;
    onAdd({ name, location, status });
    setName('');
    setLocation('');
    setStatus('Hazırlanıyor');
  };

  return (
    <div className="glass-card p-8 h-full relative overflow-hidden group">
      {/* Enhanced background decorations */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-full blur-3xl -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-700"></div>
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-indigo-500/15 to-purple-500/15 rounded-full blur-2xl -ml-16 -mb-16"></div>

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-purple-600 shadow-md border border-white/30">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
              <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 9a.75.75 0 00-1.5 0v2.25H9a.75.75 0 000 1.5h2.25V15a.75.75 0 001.5 0v-2.25H15a.75.75 0 000-1.5h-2.25V9z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Ürün Giriş Paneli</h2>
            <p className="text-xs text-slate-500 mt-0.5 font-medium">Blockchain'e kayıt ekle</p>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2.5">
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider ml-1.5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"></span>
              Ürün Adı
            </label>
            <div className="modern-input rounded-xl">
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Örn: Elektronik Koli #55"
                className="w-full p-4 bg-transparent border-0 focus:outline-none font-medium text-slate-700 placeholder:text-slate-400"
              />
            </div>
          </div>

          <div className="space-y-2.5">
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider ml-1.5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"></span>
              Konum
            </label>
            <div className="modern-input rounded-xl">
              <input 
                type="text" 
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Örn: İstanbul Depo"
                className="w-full p-4 bg-transparent border-0 focus:outline-none font-medium text-slate-700 placeholder:text-slate-400"
              />
            </div>
          </div>

          <div className="space-y-2.5">
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider ml-1.5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"></span>
              Durum
            </label>
            <div className="relative modern-input rounded-xl">
              <select 
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full p-4 bg-transparent border-0 focus:outline-none appearance-none font-medium text-slate-700 cursor-pointer"
              >
                <option>Hazırlanıyor</option>
                <option>Yola Çıktı</option>
                <option>Gümrükte</option>
                <option>Teslim Edildi</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                  <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 011.06 0L10 11.94l3.72-3.72a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.22 9.28a.75.75 0 010-1.06z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 hover:from-purple-700 hover:via-blue-700 hover:to-indigo-700 text-white py-4 rounded-xl font-bold text-base hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300 flex items-center justify-center gap-2 active:scale-[0.98] mt-6 relative overflow-hidden group/btn"
          >
            <span className="relative z-10 whitespace-nowrap">Zincire Ekle</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 relative z-10 group-hover/btn:translate-x-1 transition-transform duration-300">
               <path fillRule="evenodd" d="M3.75 12a.75.75 0 01.75-.75h13.19l-5.47-5.47a.75.75 0 011.06-1.06l6.75 6.75a.75.75 0 010 1.06l-6.75 6.75a.75.75 0 11-1.06-1.06l5.47-5.47H4.5a.75.75 0 01-.75-.75z" clipRule="evenodd" />
            </svg>
            <div className="absolute inset-0 shimmer opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
          </button>
        </form>
      </div>
    </div>
  );
}