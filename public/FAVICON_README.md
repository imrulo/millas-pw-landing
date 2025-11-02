# Favicon Setup

This project expects a `favicon.ico` file in the `public/` directory.

## How to Add a Favicon

1. Create or download a favicon.ico file (16x16, 32x32, or multi-size)
2. Place it in the `public/` directory as `favicon.ico`

### Recommended Tools

- [Favicon.io](https://favicon.io) - Generate favicons from text, images, or emojis
- [RealFaviconGenerator](https://realfavicongenerator.net/) - Comprehensive favicon generator

### Quick Tip

You can also add additional favicon formats (PNG, SVG) and reference them in `app/layout.tsx` for better browser support:

```tsx
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
```

