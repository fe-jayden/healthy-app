# Healthy App

## Công nghệ & Thư viện

### Core Dependencies
- **Next.js** (v16.0.1) - React framework hỗ trợ SSR/SSG
- **React** (v19.2.0) - Thư viện UI component
- **Recharts** (v3.3.0) - Thư viện biểu đồ cho React

### Development Dependencies
- **TypeScript** (v5) - Ngôn ngữ lập trình có type-safe
- **Tailwind CSS** (v4) - CSS framework utility-first
- **@tailwindcss/postcss** (v4) - PostCSS plugin cho Tailwind
- **ESLint** (v9) - Linting tool

## 💻 Yêu cầu hệ thống
- **Node.js**: >= 18.17.0 (khuyến nghị LTS version)
- **Package Manager**: npm / yarn / pnpm / bun

## Cài đặt
1. **Cài đặt dependencies:**
```bash
npm install

yarn install

pnpm install

bun install
```

## Cách chạy dự án

```bash
npm run dev

yarn run dev

pnpm run dev

bun run dev
```

Mở trình duyệt và truy cập: [http://localhost:3000](http://localhost:3000)

## 📁 Cấu trúc thư mục

```
healthy-app/
├── public/                 # Static assets
│   ├── icons/             # SVG icons
│   └── images/            # Ảnh (webp format)
├── src/
│   ├── app/               # Next.js App Router
│   │   ├── page.tsx       # Trang chủ
│   │   ├── layout.tsx     # Root layout
│   │   ├── columns/       # Trang bài viết
│   │   └── my-record/     # Trang ghi nhận sức khỏe
│   ├── components/        # React components
│   │   ├── common/        # Components dùng chung
│   │   ├── layout/        # Layout components (Header, Footer)
│   │   ├── top/           # Components trang chủ
│   │   ├── column/        # Components trang bài viết
│   │   └── myrecord/      # Components trang ghi nhận
│   ├── data/              # Data mock và constants
│   │   ├── top/           # Data trang chủ
│   │   ├── column/        # Data bài viết
│   │   └── myrecord/      # Data ghi nhận
│   └── types/             # TypeScript type definitions
│       ├── top/
│       ├── column/
│       └── myrecord/
├── package.json           # Dependencies và scripts
├── tsconfig.json          # TypeScript configuration
├── next.config.ts         # Next.js configuration
├── eslint.config.mjs      # ESLint configuration
└── postcss.config.mjs     # PostCSS configuration
```

## Tính năng chính

### 1. Trang chủ (`/`)
- Hiển thị biểu đồ thành tích cơ thể với Recharts
- Ghi nhận bữa ăn (sáng, trưa, tối, snack)
- Gallery ảnh với chức năng load more

### 2. Trang Columns (`/columns`)
- Danh sách bài viết theo 4 danh mục:
  - Recommended (Đề xuất)
  - Diet (Ăn kiêng)
  - Beauty (Làm đẹp)
  - Health (Sức khỏe)
- Tab navigation giữa các danh mục
- Pagination với load more

### 3. Trang My Record (`/my-record`)
- Body Record: Biểu đồ theo dõi chỉ số cơ thể
- My Exercise: Lịch sử tập luyện
- My Diary: Nhật ký cá nhân


