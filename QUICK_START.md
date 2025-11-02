# Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Environment Variables
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
NEXT_PUBLIC_BASE_URL=https://millas.pw
DOMAIN_NAME=Millas.pw
```

### 3. Run Development Server
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## 📋 Before Deploying

### Required Files to Add

1. **Favicon**: Place `favicon.ico` in `public/` directory
   - See `public/FAVICON_README.md` for details

2. **OG Image**: Create `public/og-image.png` (1200x630px)
   - See `OG_IMAGE_README.md` for details

### Optional Enhancements

- Set up email service (Resend, SendGrid) in `app/api/contact/route.ts`
- Add Vercel Analytics ID to environment variables
- Customize domain context in `app/layout.tsx` if selling a different domain

---

## 🎯 Key Features Implemented

✅ Next.js 15 with App Router
✅ TypeScript 5.x
✅ Tailwind CSS 3.4+
✅ Framer Motion animations
✅ Dark/Light mode toggle
✅ SEO optimized (metadata, OG tags, structured data)
✅ Contact form with API route
✅ WhatsApp & Email CTAs
✅ Responsive design (mobile to 4K)
✅ 404 page
✅ Sitemap & robots.txt
✅ PWA manifest

---

## 📞 Contact Links

- **WhatsApp**: https://wa.link/6difl3
- **Email**: mailto:imrulo.eth@proton.me

---

## 🔗 Deployment

See `README.md` for detailed Vercel deployment instructions.

