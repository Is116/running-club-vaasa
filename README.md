# Running Club Wasa - Modern Next.js Website

A modern, responsive redesign of the Running Club Wasa website built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- ✅ Modern, responsive design
- ✅ Fast page loads with Next.js App Router
- ✅ Optimized images with Next.js Image component
- ✅ Type-safe with TypeScript
- ✅ Styled with Tailwind CSS
- ✅ Mobile-friendly navigation
- ✅ All original functionalities preserved
- ✅ Contact form with validation
- ✅ Social media integration

## Pages

1. **Etusivu (Home)** - `/`
   - Hero section with winter season announcement
   - Pricing information
   - Coach preview images
   - Call-to-action buttons

2. **Valmentajat (Coaches)** - `/valmentajat`
   - Grid layout of all coaches
   - Coach photos, names, titles
   - Instagram links for each coach

3. **Juoksukoulun Info (Running School Info)** - `/info`
   - Detailed information about the running school
   - Schedule and pricing
   - Group levels and requirements
   - Discount information
   - GDPR document link

4. **Ilmoittaudu (Register/Contact)** - `/ilmoittaudu`
   - Contact form with validation
   - Success message feedback
   - Large featured image

## Installation

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Steps

1. Navigate to the project directory:
```bash
cd running-club-wasa
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
running-club-wasa/
├── app/
│   ├── page.tsx              # Home page
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   ├── valmentajat/
│   │   └── page.tsx          # Coaches page
│   ├── info/
│   │   └── page.tsx          # Info page
│   └── ilmoittaudu/
│       └── page.tsx          # Contact/Registration page
├── components/
│   ├── Header.tsx            # Navigation header
│   └── Footer.tsx            # Footer with social links
├── public/
│   └── images/               # Static images
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
└── next.config.js
```

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **React** - UI library
- **Next Image** - Optimized image loading

## Customization

### Colors

The main colors are defined in `tailwind.config.js`:
- Primary: `#2B5A9E` (Blue)
- Secondary: `#F5A623` (Orange)

### Images

All images are currently loaded from the original Wix CDN. To use local images:
1. Download images and place them in `public/images/`
2. Update image paths in components

### Form Submission

The contact form currently logs to console. To add backend functionality:
1. Create an API route in `app/api/contact/route.ts`
2. Update the form submission handler in `app/ilmoittaudu/page.tsx`

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms

The site can also be deployed to:
- Netlify
- AWS Amplify
- Digital Ocean App Platform
- Any Node.js hosting service

## Performance Optimizations

- Image optimization with Next.js Image component
- Lazy loading for images
- Optimized fonts
- Static generation where possible
- Responsive images

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

© 2025 Running Club Wasa. All rights reserved.

## Contact

For questions about the running club, visit the website or use the contact form.
