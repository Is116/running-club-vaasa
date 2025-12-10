# Deployment Guide

This guide will help you deploy the Running Club Wasa website to various platforms.

## Quick Deploy to Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications and is created by the Next.js team.

### Steps:

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Connect your GitHub account
   - Select your repository
   - Click "Deploy"
   
   That's it! Your site will be live in under a minute.

3. **Custom Domain (Optional)**
   - In Vercel dashboard, go to your project
   - Click "Settings" → "Domains"
   - Add your custom domain (e.g., www.runningclubwasa.com)
   - Follow the DNS configuration instructions

## Deploy to Netlify

1. **Build Settings**
   - Build command: `npm run build`
   - Publish directory: `.next`

2. **Deploy**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site"
   - Connect your GitHub repository
   - Configure build settings
   - Deploy

## Deploy to AWS Amplify

1. **Connect Repository**
   - Go to AWS Amplify Console
   - Click "New app" → "Host web app"
   - Connect your GitHub repository

2. **Build Settings**
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm ci
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```

## Deploy to DigitalOcean App Platform

1. **Create App**
   - Go to DigitalOcean App Platform
   - Click "Create App"
   - Connect your GitHub repository

2. **Configure**
   - Build command: `npm run build`
   - Run command: `npm start`
   - HTTP port: 3000

## Deploy to Traditional VPS (Ubuntu/Debian)

### Prerequisites
- Ubuntu 20.04+ or Debian 10+
- Node.js 18+ installed
- Nginx
- PM2 (for process management)

### Steps:

1. **Install Dependencies**
   ```bash
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   
   # Install PM2
   sudo npm install -g pm2
   
   # Install Nginx
   sudo apt install nginx
   ```

2. **Clone and Build**
   ```bash
   cd /var/www
   git clone YOUR_REPO_URL running-club-wasa
   cd running-club-wasa
   npm install
   npm run build
   ```

3. **Start with PM2**
   ```bash
   pm2 start npm --name "running-club-wasa" -- start
   pm2 save
   pm2 startup
   ```

4. **Configure Nginx**
   Create `/etc/nginx/sites-available/running-club-wasa`:
   ```nginx
   server {
       listen 80;
       server_name runningclubwasa.com www.runningclubwasa.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

5. **Enable Site**
   ```bash
   sudo ln -s /etc/nginx/sites-available/running-club-wasa /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

6. **SSL with Let's Encrypt**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d runningclubwasa.com -d www.runningclubwasa.com
   ```

## Environment Variables

If you need to add environment variables (like for form submission), create a `.env.local` file:

```bash
# For Vercel/Netlify, add in dashboard
# For VPS, create .env.local in project root
CONTACT_EMAIL=info@runningclubwasa.com
```

## Post-Deployment Checklist

- [ ] Test all pages load correctly
- [ ] Verify images display properly
- [ ] Test contact form submission
- [ ] Check mobile responsiveness
- [ ] Test all navigation links
- [ ] Verify social media links work
- [ ] Test on different browsers
- [ ] Set up SSL certificate
- [ ] Configure custom domain
- [ ] Set up analytics (optional)
- [ ] Set up error monitoring (optional)

## Updating the Site

### With Vercel/Netlify (Automatic)
Just push to your GitHub repository - the site will automatically rebuild and deploy.

```bash
git add .
git commit -m "Update content"
git push
```

### With VPS (Manual)
```bash
cd /var/www/running-club-wasa
git pull
npm install
npm run build
pm2 restart running-club-wasa
```

## Monitoring

### Vercel Analytics
Vercel provides built-in analytics. Enable in your dashboard.

### PM2 Monitoring (VPS)
```bash
pm2 monit
pm2 logs running-club-wasa
```

## Backup

### Database (if added later)
Set up automated backups of your database.

### Code
Your code is backed up in GitHub.

### Media Files
If you add user uploads, set up S3 or similar for storage.

## Troubleshooting

### Build Fails
- Check Node.js version (must be 18+)
- Clear `.next` folder and rebuild
- Check for TypeScript errors

### Images Not Loading
- Verify image URLs in `next.config.js`
- Check network tab in browser DevTools

### Form Not Working
- Check console for errors
- Verify API route is configured (if using)

## Support

For deployment issues:
- Next.js Documentation: https://nextjs.org/docs
- Vercel Support: https://vercel.com/support
- Community Forums: https://github.com/vercel/next.js/discussions
