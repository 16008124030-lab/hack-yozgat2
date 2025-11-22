"use client";
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import WalletConnectModal from './WalletConnectModal';

export default function Header() {
  const { isConnected, walletAddress, disconnectWallet } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const formatAddress = (address: string) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200/50 shadow-sm transition-all">
        <div className="container mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between relative">
          
          {/* SOL TARAF: ÖZEL LOGO VE MARKA İSMİ */}
          <div className="flex items-center gap-4 group cursor-pointer select-none relative z-10">
            
            {/* ÖZEL TASARIM SVG LOGO */}
            <div className="relative w-12 h-12 sm:w-14 sm:h-14">
              {/* Lojistik Logosu (Kutu ve Ok) - Modern gradient */}
              <div className="relative w-full h-full bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 rounded-xl flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 sm:w-7 sm:h-7">
                  <path d="M12.378 1.602a.75.75 0 00-.756 0L3 6.632l9 5.25 9-5.25-8.622-5.03zM21.75 7.93l-9 5.25v9l8.628-5.032a.75.75 0 00.372-.648V7.93zM11.25 22.18v-9l-9-5.25v8.57a.75.75 0 00.372.648l8.628 5.033z" />
                  <path fillRule="evenodd" d="M12 13.5a.75.75 0 01.75-.75h6.75a.75.75 0 010 1.5h-6.75a.75.75 0 01-.75-.75z" clipRule="evenodd" />
                  <path fillRule="evenodd" d="M18.75 12.75a.75.75 0 01.75.75v6.75a.75.75 0 01-1.5 0v-6.75a.75.75 0 01.75-.75z" clipRule="evenodd" />
                </svg>
                {/* Küçük bir hareket detayı */}
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 sm:w-5 sm:h-5 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full border-2 border-white flex items-center justify-center shadow-md">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>

            {/* İSİM ALANI */}
            <div className="flex flex-col justify-center">
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-[0.9] tracking-tight">
                KUZENLER
              </h1>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="h-[2px] w-6 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full"></span>
                <span className="text-xs sm:text-sm font-bold text-slate-700 tracking-wider uppercase">
                  TEDARİK
                </span>
              </div>
            </div>
          </div>

          {/* SAĞ TARAF: Butonlar */}
          <div className="flex items-center gap-4 relative z-10">
            {/* Web3 Bağlantı Durumu */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-full border border-slate-200">
              <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-slate-400'}`}></div>
              <span className="text-xs font-semibold text-slate-600">
                {isConnected ? 'Bağlı' : 'Bağlı Değil'}
              </span>
            </div>
            
            {isConnected ? (
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-xs font-mono font-semibold text-slate-700">
                    {formatAddress(walletAddress || '')}
                  </span>
                </div>
                <button 
                  onClick={disconnectWallet}
                  className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg transition-all duration-300 hover:shadow-md text-sm font-semibold"
                >
                  <span>Çıkış</span>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
                  </svg>
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setIsModalOpen(true)}
                className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 group text-sm font-semibold"
              >
                <span>Cüzdan Bağla</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9m18 0V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v3" />
                </svg>
              </button>
            )}
          </div>

        </div>
      </header>

      {/* Wallet Connect Modal */}
      <WalletConnectModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
}
