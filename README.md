# Millas.pw - Premium Domain Landing Page

A production-ready, conversion-optimized landing page for selling the premium domain **Millas.pw**. Built with Next.js 15, React 19, TypeScript, and Tailwind CSS 3.4+.

## 🚀 Features

- **Next.js 15** with App Router and Server Components
- **React 19** for optimal performance
- **TypeScript 5.x** for type safety
- **Tailwind CSS 3.4+** for styling
- **Framer Motion** for smooth animations
- **Dark/Light Mode** with theme persistence
- **SEO Optimized** with metadata, OG tags, and structured data
- **Fully Responsive** from mobile to 4K displays
- **WCAG AA Compliant** for accessibility
- **Production Ready** with all necessary files

## 📋 Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

## 🛠️ Setup & Installation

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd millas-pw-landing
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your values:

```env
NEXT_PUBLIC_BASE_URL=https://millas.pw
DOMAIN_NAME=Millas.pw
VERCEL_ANALYTICS_ID=your-analytics-id-optional
```

### 4. Run Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page.

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🚢 Deployment to Vercel

### Manual Deployment

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Add environment variables in Vercel dashboard:
     - `NEXT_PUBLIC_BASE_URL`: Your domain URL
     - `DOMAIN_NAME`: Millas.pw
   - Click "Deploy"

3. **Custom Domain (Optional)**
   - In Vercel project settings, add your custom domain
   - Update `NEXT_PUBLIC_BASE_URL` to match your domain

### Environment Variables in Vercel

Add these in your Vercel project settings:

- `NEXT_PUBLIC_BASE_URL` - Your production URL
- `DOMAIN_NAME` - The domain being sold
- `VERCEL_ANALYTICS_ID` - Optional, for analytics

## 📁 Project Structure

```
millas-pw-landing/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts          # Contact form API endpoint
│   ├── globals.css                # Global styles
│   ├── layout.tsx                 # Root layout with metadata
│   ├── not-found.tsx             # 404 page
│   ├── page.tsx                  # Main landing page
│   └── sitemap.ts                # Dynamic sitemap
├── components/
│   ├── ContactForm.tsx           # Contact form component
│   ├── DataValidation.tsx         # Market data section
│   ├── FAQ.tsx                    # FAQ section
│   ├── FloatingCTA.tsx           # Sticky WhatsApp button
│   ├── Footer.tsx                 # Footer component
│   ├── Hero.tsx                  # Hero section
│   ├── MarketProof.tsx           # Social proof section
│   ├── Provenance.tsx            # Domain history section
│   ├── SocialShare.tsx           # Social sharing section
│   ├── StructuredData.tsx        # JSON-LD schema
│   ├── ThemeProvider.tsx         # Theme provider wrapper
│   ├── ThemeToggle.tsx           # Dark/light mode toggle
│   ├── TrustProcess.tsx          # Escrow & trust section
│   └── ValueProposition.tsx      # Value props section
├── public/
│   ├── favicon.ico               # Site favicon
│   ├── manifest.json             # PWA manifest
│   └── robots.txt                # Robots file
├── .env.example                  # Environment variables template
├── .eslintrc.json                # ESLint config
├── .gitignore                    # Git ignore file
├── next.config.js                # Next.js config
├── package.json                  # Dependencies
├── postcss.config.js             # PostCSS config
├── tailwind.config.ts            # Tailwind config
├── tsconfig.json                 # TypeScript config
└── README.md                     # This file
```

## 🎨 Customization

### Domain Context

The landing page is dynamically generated based on domain semantic analysis. To customize for a different domain:

1. Update `DOMAIN_NAME` in `app/layout.tsx`
2. Modify `domainContext` object in `app/layout.tsx` to match the new domain
3. Update all references to "Millas.pw" throughout components
4. Adjust industry keywords, use cases, and value propositions

### Colors

Edit `tailwind.config.ts` to customize the premium color palette:

```typescript
colors: {
  premium: {
    gold: '#D4AF37',
    navy: '#1A1F35',
    // ... customize as needed
  },
}
```

### Content

- **Hero Section**: Edit `components/Hero.tsx`
- **Value Props**: Edit `components/ValueProposition.tsx`
- **Use Cases**: Edit `components/UseCases.tsx`
- **FAQs**: Edit `components/FAQ.tsx`

## 🔗 Contact Links

- **WhatsApp**: https://wa.link/6difl3
- **Email**: mailto:imrulo.eth@proton.me

## 📊 Performance

Target metrics:
- Lighthouse Score: ≥95
- Load Time: <2s
- First Contentful Paint: <1.5s

## 🔒 Security & Privacy

- No cookies
- No tracking (except optional Vercel Analytics)
- GDPR compliant
- Contact form data handled securely

## 📝 License

Private project - All rights reserved.

## 👤 Author

Made with ❤️ by **imrulo.eth**

---

**Note**: This is a domain landing page for sale purposes only. No active services are implied.

