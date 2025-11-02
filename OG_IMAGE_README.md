# OG Image Setup

The landing page references an OG image at `/og-image.png` for social media previews.

## Generate OG Image

### Option 1: Using @vercel/og (Recommended)

You can create a dynamic OG image using Next.js API route:

1. Install `@vercel/og`:
   ```bash
   npm install @vercel/og
   ```

2. Create `app/api/og/route.ts` to generate dynamic OG images

3. Update metadata in `app/layout.tsx` to point to `/api/og`

### Option 2: Static Image

1. Create a 1200x630px image
2. Include the domain name "Millas.pw" prominently
3. Add text: "Premium Domain for Sale"
4. Use the premium color scheme (gold + navy)
5. Save as `public/og-image.png`

### Quick Tools

- [Canva](https://canva.com) - Social media template (1200x630)
- [Figma](https://figma.com) - Design custom OG image
- [Cloudinary](https://cloudinary.com) - Dynamic image generation

The OG image will appear when sharing the domain landing page on:
- X (Twitter)
- LinkedIn
- Facebook
- Slack
- Discord

