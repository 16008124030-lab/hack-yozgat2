# v0 Prompt - Kuzenler Tedarik Lojistik Takip Sistemi

## 📋 PROMPT (v0'a Kopyala-Yapıştır)

```
Create a modern, blockchain-based logistics tracking dashboard using Next.js 16, TypeScript, and Tailwind CSS.

**Design Style:**
- Clean, minimalist design with glassmorphism effects
- Light gradient background (slate-50 to slate-100)
- Subtle purple/blue accent colors (purple-600, blue-600, indigo-600)
- Modern card-based UI with soft shadows and rounded corners
- Smooth hover animations and transitions

**Layout:**
- Sticky header with logo (left) and wallet connect button (right)
- Hero section with centered title and description
- Two-column grid layout:
  - Left: Product entry form (sticky on desktop)
  - Right: Product list with tracking cards

**Components Needed:**

1. **Header Component:**
   - Logo with gradient background (purple to blue)
   - Brand name "KUZENLER TEDARİK"
   - Wallet connect button on the right
   - Sticky positioning with backdrop blur

2. **Product Form Component:**
   - Glassmorphism card with subtle background decorations
   - Three input fields:
     - Product Name (text input)
     - Location (text input)
     - Status (dropdown: Hazırlanıyor, Yola Çıktı, Gümrükte, Teslim Edildi)
   - Submit button with gradient (purple to indigo) and arrow icon
   - Modern input styling with focus effects

3. **Product List Component:**
   - Glassmorphism card container
   - Header with title "Sevkiyat Takibi" and live count badge
   - Scrollable list of product cards
   - Each product card shows:
     - Status icon with gradient background (emoji or icon)
     - Product name and ID badge
     - Location with pin icon
     - Status badge with color coding
     - Timestamp
     - Small arrow button (top-right) linking to detail page
   - Empty state with truck emoji
   - Hover effects: lift animation, shimmer, border accent

4. **Product Detail Page:**
   - Back button to home
   - Product info card with large status icon
   - Two info boxes: Location and Last Update
   - Tracking timeline showing all steps:
     - Completed steps: green checkmark, colored background
     - Pending steps: gray circle, muted background
     - Each step shows: name, date, location
     - Vertical timeline connector

**Color Coding by Status:**
- Hazırlanıyor: Amber/Orange (amber-500 to orange-500)
- Yola Çıktı: Blue/Cyan (blue-500 to cyan-500)
- Gümrükte: Purple/Indigo (purple-500 to indigo-500)
- Teslim Edildi: Emerald/Green (emerald-500 to green-500)

**Technical Requirements:**
- Use Next.js App Router
- TypeScript for type safety
- Tailwind CSS for styling
- Client components where needed ("use client")
- React hooks (useState) for form state
- Next.js Link for navigation
- Responsive design (mobile-first)

**CSS Classes to Include:**
- .glass-card: white background with backdrop blur, rounded corners, shadow
- .modern-input: white background, border, focus effects with transform
- Custom scrollbar styling
- Smooth transitions and hover effects

**Features:**
- Add new products via form
- Display products in real-time list
- Click product card or arrow to view details
- Timeline visualization of tracking steps
- Status-based color coding throughout
- Empty states with helpful messages
- Loading and hover states

**Visual Details:**
- Subtle gradient backgrounds in cards
- Soft shadows and borders
- Icon usage: location pins, clocks, arrows, checkmarks
- Emoji icons for status (truck, package, checkmark, customs)
- Smooth animations on interactions
- Professional, trustworthy appearance
```

---

## 🎯 v0'a Nasıl Kullanılır?

### Adım 1: v0.dev'e Git
1. Tarayıcında [v0.dev](https://v0.dev) sitesini aç
2. Yeni bir proje başlat

### Adım 2: Prompt'u Kopyala
Yukarıdaki ``` işaretleri arasındaki TÜM metni kopyala (başlangıçtan sona kadar)

### Adım 3: v0'a Yapıştır ve Üret
1. v0'un prompt alanına yapıştır
2. "Generate" veya "Create" butonuna tıkla
3. v0 bileşenleri oluşturmaya başlayacak

### Adım 4: v0 Ne Üretecek?
v0 şunları oluşturacak:
- ✅ **Header.tsx** - Logo ve cüzdan butonu
- ✅ **ProductForm.tsx** - Ürün ekleme formu
- ✅ **ProductList.tsx** - Ürün listesi kartları
- ✅ **ProductDetail page** - Detay sayfası ve timeline
- ✅ **globals.css** - Glassmorphism stilleri
- ✅ Tüm animasyonlar ve hover efektleri

---

## 📝 v0'dan Sonra Ne Yapmalısın?

### 1. Kodu İncele
v0'un ürettiği kodu gözden geçir:
- Bileşen yapısını anla
- Stil yaklaşımını kontrol et
- Eksik olan özellikleri belirle

### 2. Projene Entegre Et
```bash
# v0'dan kopyaladığın dosyaları projene ekle:
frontnext/app/components/Header.tsx
frontnext/app/components/ProductForm.tsx
frontnext/app/components/ProductList.tsx
frontnext/app/product/[id]/page.tsx
```

### 3. State Management Ekle
v0 sadece UI üretir, state management'ı sen eklemelisin:
- Form state (useState)
- Product list state
- Form submit handler
- Navigation logic

### 4. Backend Bağla (İsteğe Bağlı)
- API endpoint'leri ekle
- Real-time updates için WebSocket
- Database entegrasyonu

---

## 🔄 İteratif Geliştirme

v0 ile çalışırken şu komutları kullanabilirsin:

### Tasarım İyileştirmeleri:
```
"Make the cards more modern"
"Add more animations"
"Change colors to darker theme"
"Make it more minimalist"
```

### Özellik Ekleme:
```
"Add a search bar to filter products"
"Create a statistics dashboard"
"Add export to PDF button"
"Create a mobile menu"
```

### Düzeltmeler:
```
"Fix the responsive layout"
"Improve the timeline design"
"Make buttons more accessible"
"Add loading states"
```

---

## 💡 İpuçları

1. **İlk Versiyonu Al**: v0'un ilk ürettiği kodu al, sonra iteratif olarak iyileştir
2. **Spesifik Ol**: "Make it better" yerine "Add hover effects to cards" de
3. **Parçalara Ayır**: Büyük değişiklikler için component'leri tek tek iste
4. **Stil Uyumu**: v0'un ürettiği stilleri mevcut projenle uyumlu hale getir

---

## 🚀 Hızlı Başlangıç

1. **v0.dev'e git** → [https://v0.dev](https://v0.dev)
2. **Prompt'u kopyala** → Yukarıdaki prompt'u al
3. **Yapıştır ve üret** → v0'a ver
4. **Kodu al** → v0'un ürettiği kodu kopyala
5. **Projene ekle** → Mevcut projene entegre et
6. **State ekle** → useState ve handler'ları bağla
7. **Test et** → Çalıştır ve kontrol et

---

**Hazır! Artık v0'a prompt'u verebilirsin. 🎉**

