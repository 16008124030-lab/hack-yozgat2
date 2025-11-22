"use client";
import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import WalletConnectModal from './WalletConnectModal';
import RegisterModal from './RegisterModal';
import LoginPasswordModal from './LoginPasswordModal';

export default function LoginScreen() {
  const { isConnected, walletAddress, user, isLoading } = useAuth();
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [error, setError] = useState('');
  const [userExists, setUserExists] = useState(false);

  // Cüzdan bağlandıktan sonra kullanıcı kontrolü
  useEffect(() => {
    if (isConnected && walletAddress && !user && !isLoggingIn && !isRegisterModalOpen && !isPasswordModalOpen) {
      // Kullanıcı kayıtlı mı kontrol et
      checkUserExists();
    }
  }, [isConnected, walletAddress, user]);

  const checkUserExists = async () => {
    try {
      setIsLoggingIn(true);
      setError('');
      
      // Backend'de kullanıcı var mı kontrol et (şifre olmadan)
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Bağlantı zaman aşımı')), 3000)
      );
      
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);
      
      const response = await Promise.race([
        fetch(`http://localhost:3001/api/auth/user/${walletAddress}`, {
          signal: controller.signal
        }),
        timeoutPromise
      ]) as Response;
      
      clearTimeout(timeoutId);
      
      if (response.ok) {
        // Kullanıcı kayıtlı - şifre modalını aç
        setUserExists(true);
        setIsPasswordModalOpen(true);
      } else if (response.status === 404) {
        // Kullanıcı kayıtlı değil - kayıt modalını aç
        setUserExists(false);
        setIsRegisterModalOpen(true);
      }
    } catch (err: any) {
      const errorMessage = err.message || '';
      console.log('User check error:', errorMessage);
      
      if (
        errorMessage.includes('zaman aşımı') ||
        errorMessage.includes('timeout') ||
        errorMessage.includes('Failed to fetch') ||
        errorMessage.includes('NetworkError') ||
        errorMessage.includes('fetch') ||
        errorMessage.includes('aborted')
      ) {
        // Backend çalışmıyor - kayıt modalını aç (kullanıcı kayıt olabilir)
        setIsRegisterModalOpen(true);
      } else {
        // Diğer hatalar - kayıt modalını aç
        setIsRegisterModalOpen(true);
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">Yükleniyor...</p>
        </div>
      </div>
    );
  }

  // Kullanıcı giriş yapmışsa hiçbir şey gösterme
  if (isConnected && user) {
    return null;
  }

  // Cüzdan bağlandı ama kullanıcı kayıtlı değil - kontrol ediliyor veya kayıt modalı açık
  if (isConnected && !user) {
    // Eğer kayıt modalı açıksa direkt göster
    if (isRegisterModalOpen) {
      return (
        <>
          <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-purple-50/30 to-blue-50/30 p-4">
            <RegisterModal
              isOpen={isRegisterModalOpen}
              onClose={() => setIsRegisterModalOpen(false)}
              walletAddress={walletAddress || ''}
              onRegisterSuccess={() => {
                setIsRegisterModalOpen(false);
                window.location.reload();
              }}
            />
          </div>
        </>
      );
    }
    
    // Kontrol ediliyor
    if (isLoggingIn) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-purple-50/30 to-blue-50/30 p-4">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-600 font-medium">Kullanıcı bilgileri kontrol ediliyor...</p>
            {error && (
              <p className="text-sm text-red-600 mt-2">{error}</p>
            )}
          </div>
        </div>
      );
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-purple-50/30 to-blue-50/30 p-4">
      <div className="max-w-md w-full">
        {/* Logo ve Başlık */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 rounded-3xl shadow-2xl mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10 text-white">
              <path d="M12.378 1.602a.75.75 0 00-.756 0L3 6.632l9 5.25 9-5.25-8.622-5.03zM21.75 7.93l-9 5.25v9l8.628-5.032a.75.75 0 00.372-.648V7.93zM11.25 22.18v-9l-9-5.25v8.57a.75.75 0 00.372.648l8.628 5.033z" />
              <path fillRule="evenodd" d="M12 13.5a.75.75 0 01.75-.75h6.75a.75.75 0 010 1.5h-6.75a.75.75 0 01-.75-.75z" clipRule="evenodd" />
              <path fillRule="evenodd" d="M18.75 12.75a.75.75 0 01.75.75v6.75a.75.75 0 01-1.5 0v-6.75a.75.75 0 01.75-.75z" clipRule="evenodd" />
            </svg>
          </div>
          <h1 className="text-4xl font-black text-slate-900 mb-2">
            KUZENLER <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">TEDARİK</span>
          </h1>
          <p className="text-slate-600 font-medium">
            Blockchain tabanlı lojistik takip sistemi
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/50">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              Hoş Geldiniz
            </h2>
            <p className="text-slate-600">
              Devam etmek için cüzdanınızı bağlayın
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <button
            onClick={() => setIsWalletModalOpen(true)}
            disabled={isLoggingIn}
            className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoggingIn ? (
              <>
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Kontrol ediliyor...</span>
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9m18 0V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v3" />
                </svg>
                <span>Cüzdan Bağla</span>
              </>
            )}
          </button>

          <p className="text-xs text-slate-500 text-center mt-6">
            Cüzdanınızı bağlayarak, hizmet şartlarımızı ve gizlilik politikamızı kabul etmiş olursunuz.
          </p>
        </div>

        {/* Info */}
        <div className="mt-6 text-center">
          <p className="text-sm text-slate-500">
            MetaMask, WalletConnect veya diğer Web3 cüzdanlarınızı kullanabilirsiniz
          </p>
        </div>
      </div>

      {/* Wallet Connect Modal */}
      <WalletConnectModal 
        isOpen={isWalletModalOpen} 
        onClose={() => setIsWalletModalOpen(false)} 
      />

      {/* Register Modal */}
      {walletAddress && (
        <RegisterModal
          isOpen={isRegisterModalOpen}
          onClose={() => setIsRegisterModalOpen(false)}
          walletAddress={walletAddress}
          onRegisterSuccess={() => {
            setIsRegisterModalOpen(false);
            // Kullanıcı kaydı başarılı, sayfa yenilenecek
            window.location.reload();
          }}
        />
      )}

      {/* Login Password Modal */}
      {walletAddress && (
        <LoginPasswordModal
          isOpen={isPasswordModalOpen}
          onClose={() => setIsPasswordModalOpen(false)}
          walletAddress={walletAddress}
          onLoginSuccess={() => {
            setIsPasswordModalOpen(false);
            // Giriş başarılı, sayfa yenilenecek
            window.location.reload();
          }}
        />
      )}
    </div>
  );
}

