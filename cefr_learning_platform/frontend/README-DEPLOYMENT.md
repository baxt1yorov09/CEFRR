# CEFR English Learning Platform - Deployment Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Django backend running on port 8000

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will be available at `http://localhost:5174`

## 📦 Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Deployment Options

### 1. Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### 2. Netlify
```bash
# Build and deploy to Netlify
npm run build
# Upload dist/ folder to Netlify
```

### 3. Docker
```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=0 /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### 4. Static Hosting (Apache/Nginx)
```bash
# Build
npm run build

# Upload dist/ folder to your web server
```

## 🔧 Environment Variables

Create `.env.production`:
```env
VITE_API_URL=https://your-backend-api.com
VITE_STRIPE_PUBLIC_KEY=pk_live_...
VITE_WEBSOCKET_URL=wss://your-backend-api.com/ws
```

## 🎯 Performance Optimization

### Built-in Optimizations
- ✅ Code splitting with React.lazy()
- ✅ Image optimization with lazy loading
- ✅ Bundle analysis with Vite
- ✅ CSS minification with Tailwind
- ✅ Tree shaking for unused code

### Additional Optimizations
```bash
# Analyze bundle size
npm run build -- --analyze

# Lint and fix code
npm run lint:fix
```

## 🔒 Security Considerations

- ✅ CORS configured for API
- ✅ Environment variables for secrets
- ✅ HTTPS in production
- ✅ Content Security Policy headers

## 📊 Monitoring

### Recommended Tools
- Google Analytics for user tracking
- Sentry for error monitoring
- Vercel Analytics for performance
- Lighthouse for accessibility

## 🔄 CI/CD Pipeline

### GitHub Actions Example
```yaml
name: Deploy to Production
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npm run build
      - uses: vercel/action@v1
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## 🐛 Troubleshooting

### Common Issues

1. **Build fails with memory errors**
   ```bash
   export NODE_OPTIONS="--max-old-space-size=4096"
   npm run build
   ```

2. **API calls failing in production**
   - Check CORS settings on backend
   - Verify API URL in environment variables
   - Ensure HTTPS is properly configured

3. **Images not loading**
   - Check image paths in production build
   - Verify static file serving configuration

4. **Slow initial load**
   - Enable gzip compression on server
   - Add proper caching headers
   - Consider CDN for static assets

## 📱 Mobile Optimization

- ✅ Responsive design for all screen sizes
- ✅ Touch-friendly interactions
- ✅ PWA ready (add manifest.json)
- ✅ Optimized images for mobile

## 🎨 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile Safari iOS 14+
- Chrome Mobile Android 10+

## 📞 Support

For deployment issues:
1. Check the console for errors
2. Verify environment variables
3. Test API connectivity
4. Review build logs

---

**Platform Status**: ✅ Production Ready  
**Last Updated**: March 2024  
**Version**: 1.0.0
