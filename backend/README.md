# Backend Server

## Kurulum

```bash
npm install
```

## Başlatma

```bash
node server.js
```

Backend `http://localhost:3001` adresinde çalışacak.

## Endpoint'ler

- `POST /api/auth/register` - Kullanıcı kaydı
- `POST /api/auth/login` - Kullanıcı girişi
- `GET /api/auth/user/:walletAddress` - Kullanıcı bilgilerini getir

## Önemli Not

Backend çalışmadan frontend çalışmaz! Önce backend'i başlatın.

