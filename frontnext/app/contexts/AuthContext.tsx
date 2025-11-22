"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  walletAddress: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  createdAt?: string;
  lastLogin?: string;
}

interface AuthContextType {
  isConnected: boolean;
  walletAddress: string | null;
  user: User | null;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  register: (userData: { name: string; email: string; phone?: string; company?: string }) => Promise<void>;
  login: () => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Sayfa yüklendiğinde localStorage'dan kontrol et
  useEffect(() => {
    const savedAddress = localStorage.getItem('walletAddress');
    const savedUser = localStorage.getItem('user');
    
    if (savedAddress) {
      setWalletAddress(savedAddress);
      setIsConnected(true);
      
      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch (e) {
          console.error('User data parse error:', e);
        }
      }
    }
    setIsLoading(false);
  }, []);

  const connectWallet = async () => {
    try {
      setIsLoading(true);
      
      // MetaMask veya diğer wallet'ları kontrol et
      if (typeof window !== 'undefined' && (window as any).ethereum) {
        // Gerçek Web3 bağlantısı
        const accounts = await (window as any).ethereum.request({
          method: 'eth_requestAccounts',
        });
        
        if (accounts && accounts.length > 0) {
          const address = accounts[0];
          setWalletAddress(address);
          setIsConnected(true);
          localStorage.setItem('walletAddress', address);
          
          // Kullanıcı bilgilerini kontrol et
          await checkUserExists(address);
        }
      } else {
        // Mock bağlantı (geliştirme için)
        const mockAddress = '0x' + Array.from({ length: 40 }, () => 
          Math.floor(Math.random() * 16).toString(16)
        ).join('');
        
        setWalletAddress(mockAddress);
        setIsConnected(true);
        localStorage.setItem('walletAddress', mockAddress);
        
        // Kullanıcı bilgilerini kontrol et
        await checkUserExists(mockAddress);
      }
    } catch (error) {
      console.error('Wallet connection error:', error);
      alert('Cüzdan bağlantısı başarısız. Lütfen tekrar deneyin.');
    } finally {
      setIsLoading(false);
    }
  };

  const checkUserExists = async (address: string) => {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000); // 3 saniye timeout
      
      const response = await fetch(`http://localhost:3001/api/auth/user/${address}`, {
        signal: controller.signal,
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      clearTimeout(timeoutId);
      
      if (response.ok) {
        const data = await response.json();
        if (data.success && data.user) {
          setUser(data.user);
          localStorage.setItem('user', JSON.stringify(data.user));
        }
      }
    } catch (error: any) {
      // Backend hatası veya timeout - sessizce geç, login fonksiyonu halledecek
      console.error('User check error:', error);
      // Hata durumunda user null kalır, login ekranı kayıt modalını açacak
    }
  };

  const register = async (userData: { name: string; email: string; phone?: string; company?: string }) => {
    if (!walletAddress) {
      throw new Error('Önce cüzdan bağlanmalı');
    }

    try {
      const response = await fetch('http://localhost:3001/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          walletAddress,
          ...userData
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Kayıt başarısız');
      }

      if (data.success && data.user) {
        setUser(data.user);
        localStorage.setItem('user', JSON.stringify(data.user));
      }
    } catch (error: any) {
      throw error;
    }
  };

  const login = async (password?: string) => {
    if (!walletAddress) {
      throw new Error('Önce cüzdan bağlanmalı');
    }

    if (!password) {
      throw new Error('Şifre gerekli');
    }

    try {
      const response = await fetch('http://localhost:3001/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          walletAddress,
          password
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Giriş başarısız');
      }

      if (data.success && data.user) {
        setUser(data.user);
        localStorage.setItem('user', JSON.stringify(data.user));
      }
    } catch (error: any) {
      throw error;
    }
  };

  const disconnectWallet = () => {
    setWalletAddress(null);
    setUser(null);
    setIsConnected(false);
    localStorage.removeItem('walletAddress');
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider
      value={{
        isConnected,
        walletAddress,
        user,
        connectWallet,
        disconnectWallet,
        register,
        login,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

