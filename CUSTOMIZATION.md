# Setup and Customization Guide

## Initial Setup

### 1. Install Node.js
Download and install Node.js 18 or later from [nodejs.org](https://nodejs.org)

### 2. Install Dependencies
```bash
cd running-club-wasa
npm install
```

### 3. Run Development Server
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## Customization Guide

### Updating Content

#### Home Page (`app/page.tsx`)

**Change Season Information:**
```typescript
<h1 className="text-4xl md:text-5xl font-bold mb-6 max-w-4xl">
  RCW juoksukoulun talvikausi 2025 alkaa 14.lokakuuta. Kausi sisältää 10 ohjattua harjoitusta.
</h1>
```

**Update Pricing:**
```typescript
<Link href="/info" className="...">
  Hinta 98 € (93 € opiskelijat)
</Link>
```

#### Coaches Page (`app/valmentajat/page.tsx`)

**Add/Remove/Edit Coaches:**
```typescript
const coaches = [
  {
    name: 'Coach Name',
    title: 'Title/Role',
    instagram: 'instagram_handle',
    image: 'https://path-to-image.jpg',
  },
  // Add more coaches...
]
```

#### Info Page (`app/info/page.tsx`)

**Update Schedule and Dates:**
```typescript
<p>
  Running Club Wasan talvikausi 2025 alkaa tiistaina 14.10 klo 18:15...
</p>
```

**Update Pricing:**
```typescript
<p>
  Juoksukoulun hinta on <strong>98 €</strong> / (opiskelijat <strong>88 €</strong>)
</p>
```

### Styling Changes

#### Colors (`tailwind.config.js`)

```javascript
theme: {
  extend: {
    colors: {
      primary: '#2B5A9E',      // Main blue color
      secondary: '#F5A623',    // Accent orange color
    },
  },
}
```

To change colors throughout the site, update these values.

#### Fonts

Add custom fonts in `app/layout.tsx`:

```typescript
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

// Then use in layout:
<body className={inter.className}>
```

### Images

#### Using Local Images

1. **Download images** and place in `public/images/`
2. **Update image paths:**

```typescript
// Before (using external URL):
<Image src="https://static.wixstatic.com/..." />

// After (using local image):
<Image src="/images/your-image.jpg" />
```

#### Optimizing Images

Images should be:
- JPG for photos
- PNG for graphics with transparency
- WebP for best compression (modern browsers)
- Max width: 1920px for hero images
- Max width: 800px for content images

### Contact Form

#### Adding Email Functionality

1. **Install nodemailer:**
```bash
npm install nodemailer
npm install --save-dev @types/nodemailer
```

2. **Create API route** `app/api/contact/route.ts`:
```typescript
import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request: Request) {
  const { name, email, message } = await request.json()

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })

  try {
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.CONTACT_EMAIL,
      subject: `New Contact Form Submission from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ success: false }, { status: 500 })
  }
}
```

3. **Update form handler** in `app/ilmoittaudu/page.tsx`:
```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  })

  if (response.ok) {
    setSubmitted(true)
  }
}
```

4. **Add environment variables** to `.env.local`:
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
CONTACT_EMAIL=info@runningclubwasa.com
```

### Navigation

#### Add New Page

1. **Create page directory:**
```bash
mkdir app/your-new-page
```

2. **Create page file** `app/your-new-page/page.tsx`:
```typescript
export default function YourNewPage() {
  return (
    <div>
      <h1>Your New Page</h1>
    </div>
  )
}
```

3. **Add to navigation** in `components/Header.tsx`:
```typescript
const navItems = [
  { label: 'Etusivu', href: '/' },
  { label: 'Valmentajat', href: '/valmentajat' },
  { label: 'Juoksukoulun info', href: '/info' },
  { label: 'Your New Page', href: '/your-new-page' }, // Add this
  { label: 'Ilmoittaudu', href: '/ilmoittaudu' },
]
```

### Social Media Links

Update in `components/Header.tsx` and `components/Footer.tsx`:

```typescript
<a href="https://www.instagram.com/YOUR_HANDLE/">
<a href="https://www.facebook.com/YOUR_PAGE/">
```

### SEO Optimization

#### Update Metadata

In each page file, add metadata:

```typescript
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Your Page Title - Running Club Wasa',
  description: 'Your page description for search engines',
}
```

#### Add Sitemap

Create `app/sitemap.ts`:

```typescript
import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://www.runningclubwasa.com',
      lastModified: new Date(),
    },
    {
      url: 'https://www.runningclubwasa.com/valmentajat',
      lastModified: new Date(),
    },
    {
      url: 'https://www.runningclubwasa.com/info',
      lastModified: new Date(),
    },
    {
      url: 'https://www.runningclubwasa.com/ilmoittaudu',
      lastModified: new Date(),
    },
  ]
}
```

### Analytics

#### Add Google Analytics

1. **Create** `app/components/Analytics.tsx`:

```typescript
'use client'

import Script from 'next/script'

export default function Analytics() {
  const GA_ID = process.env.NEXT_PUBLIC_GA_ID

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_ID}');
        `}
      </Script>
    </>
  )
}
```

2. **Add to layout** `app/layout.tsx`:

```typescript
import Analytics from './components/Analytics'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

### Responsive Design

The site is already mobile-responsive. Test using:

```bash
# Open in browser and use DevTools
# Or test on actual devices
```

Breakpoints (from Tailwind CSS):
- `sm:` 640px and up
- `md:` 768px and up
- `lg:` 1024px and up
- `xl:` 1280px and up

### Performance Optimization

#### Image Optimization
- Already using Next.js Image component
- Automatically optimizes and serves WebP
- Lazy loads images by default

#### Code Splitting
- Next.js automatically code-splits by route
- Each page only loads necessary JavaScript

### Testing

```bash
# Build for production to test
npm run build
npm start

# Or run development server
npm run dev
```

### Common Customizations

#### Change Hero Image Height
In `app/page.tsx`:
```typescript
<section className="relative w-full h-[500px]"> // Change 500px
```

#### Change Layout Width
In any page:
```typescript
<div className="max-w-6xl mx-auto"> // Change max-w-6xl
```

Available widths:
- `max-w-4xl` (896px)
- `max-w-5xl` (1024px)
- `max-w-6xl` (1152px)
- `max-w-7xl` (1280px)

#### Adjust Spacing
Use Tailwind spacing utilities:
- `py-16` = padding top/bottom (64px)
- `px-4` = padding left/right (16px)
- `gap-8` = gap between grid items (32px)

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000
# Or use different port
npm run dev -- -p 3001
```

### Images Not Loading
- Check image URLs are correct
- Verify `next.config.js` has correct domains
- Check network tab in browser DevTools

### TypeScript Errors
```bash
# Check for errors
npm run build

# Fix common issues
npm install --save-dev @types/react @types/node
```

### Styling Not Applied
```bash
# Restart dev server
# Clear .next folder
rm -rf .next
npm run dev
```

## Getting Help

- Next.js Docs: https://nextjs.org/docs
- Tailwind Docs: https://tailwindcss.com/docs
- TypeScript Docs: https://www.typescriptlang.org/docs

## Best Practices

1. **Always test locally** before deploying
2. **Use TypeScript** for type safety
3. **Optimize images** before uploading
4. **Keep dependencies updated**
5. **Use semantic HTML**
6. **Test on mobile devices**
7. **Keep code organized**
8. **Comment complex logic**
9. **Use version control** (Git)
10. **Backup regularly**
