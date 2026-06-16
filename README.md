# 🃏 Card Score Tracker

Aplikasi web untuk mencatat skor permainan kartu remi secara cepat, sederhana, dan tanpa perlu login. Seluruh data tersimpan secara lokal di browser — bisa digunakan kapan saja, bahkan tanpa koneksi internet.

> Gak perlu kertas lagi buat catat skor. Tinggal buka, input, selesai.

---

## ✨ Fitur Utama

| Fitur | Deskripsi |
|---|---|
| 🎮 **Multiple Game** | Buat dan kelola banyak permainan sekaligus |
| 👥 **Manajemen Pemain** | Tambah, edit, hapus, dan atur urutan pemain |
| 📝 **Input Skor per Ronde** | Input skor untuk semua pemain dalam satu dialog |
| 🔢 **Kalkulasi Otomatis** | Total skor & ranking dihitung otomatis setiap ronde |
| 📊 **Statistik** | Lihat jumlah ronde, pemain terbaik/terakhir, dan rata-rata skor |
| 🏆 **Ranking & Highlight** | Pemain #1 mendapat highlight khusus |
| ↩️ **Undo & Edit** | Bisa edit ronde lama atau undo ronde terakhir |
| ➖ **Skor Negatif** | Mendukung skor positif, nol, dan negatif |
| 📜 **Riwayat Ronde** | Timeline lengkap setiap ronde yang sudah dimainkan |
| 🌙 **Dark Mode** | Pilih tema Light, Dark, atau ikuti sistem |
| 📱 **PWA Ready** | Bisa di-install sebagai aplikasi di HP |
| 💾 **Offline & Lokal** | Semua data di browser, tanpa server, tanpa login |

---

## 🛠️ Tech Stack

| Teknologi | Kegunaan |
|---|---|
| [Next.js 16](https://nextjs.org/) (App Router) | Framework React |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Tailwind CSS 4](https://tailwindcss.com/) | Styling |
| [shadcn/ui](https://ui.shadcn.com/) | Komponen UI |
| [Zustand](https://zustand.docs.pmnd.rs/) | State management |
| [Framer Motion](https://www.framer.com/motion/) | Animasi & transisi |
| [Lucide Icons](https://lucide.dev/) | Ikon |
| [Sonner](https://sonner.emilkowal.ski/) | Toast notification |
| [next-themes](https://github.com/pacocoursey/next-themes) | Dark mode |
| [Vaul](https://vaul.emilkowal.ski/) | Mobile drawer |
| [html2canvas](https://html2canvas.hertzen.com/) | Export scoreboard |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 atau lebih baru
- npm, yarn, pnpm, atau bun

### Instalasi

```bash
# Clone repository
git clone <repo-url>
cd score-tracker/app

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Build Production

```bash
npm run build
npm start
```

---

## 📁 Struktur Proyek

```
app/
├── public/
│   ├── manifest.json          # PWA manifest
│   ├── icon-192.png           # App icon
│   └── icon-512.png           # App icon
│
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Landing page — daftar game
│   │   ├── globals.css        # Global styles & theme tokens
│   │   └── game/
│   │       ├── new/           # Halaman buat game baru
│   │       └── [id]/          # Halaman scoreboard per game
│   │
│   ├── components/
│   │   ├── game/              # GameCard, EmptyState
│   │   ├── layout/            # Header, ThemeToggle, PageTransition
│   │   ├── rounds/            # AddRoundDialog, RoundTimeline
│   │   ├── scoreboard/        # PlayerCard
│   │   ├── statistics/        # StatsGrid
│   │   └── ui/                # shadcn/ui components
│   │
│   ├── hooks/
│   │   └── useMediaQuery.ts   # Responsive breakpoint hook
│   │
│   ├── store/
│   │   └── gameStore.ts       # Zustand store — semua game logic
│   │
│   ├── lib/                   # Utility functions
│   └── types/
│       └── index.ts           # TypeScript interfaces
│
├── package.json
├── tsconfig.json
├── next.config.ts
└── tailwind + postcss config
```

---

## 📖 Cara Pakai

### 1. Buat Game Baru
Klik **"Buat Game Baru"** → Isi nama permainan → Tambah minimal 2 pemain → Mulai!

### 2. Input Skor
Klik **"+ Tambah Ronde"** → Isi skor tiap pemain → **Simpan**. Skor langsung terhitung otomatis.

### 3. Lihat Ranking
Scoreboard menampilkan ranking real-time. Pemain #1 mendapat highlight 🏆.

### 4. Edit / Undo
- Klik ronde di timeline untuk **edit** skor
- Gunakan **Undo** untuk membatalkan ronde terakhir

### 5. Kelola Game
- **Reset** — hapus semua ronde, pemain tetap ada
- **Hapus** — hapus game sepenuhnya

---

## 🎨 Tema

Aplikasi mendukung tiga mode tema:

- ☀️ **Light** — tampilan terang
- 🌙 **Dark** — tampilan gelap
- 💻 **System** — mengikuti pengaturan sistem

Klik ikon tema di header untuk mengganti.

---

## 📱 Install sebagai Aplikasi (PWA)

1. Buka aplikasi di Chrome / Edge
2. Klik **"Install"** atau **"Add to Home Screen"**
3. Aplikasi bisa diakses seperti app native di HP

---

## 📄 Scripts

| Script | Deskripsi |
|---|---|
| `npm run dev` | Jalankan development server |
| `npm run build` | Build untuk production |
| `npm start` | Jalankan production server |
| `npm run lint` | Jalankan ESLint |

---

## 🗃️ Data & Penyimpanan

- Semua data disimpan di **Local Storage** browser
- Storage key: `card-score-tracker-storage`
- **Tidak ada backend** — data 100% di perangkat pengguna
- Data tetap ada setelah browser ditutup
- Untuk menghapus semua data, clear Local Storage atau hapus semua game dari aplikasi

---

## 📝 License

Private project.
