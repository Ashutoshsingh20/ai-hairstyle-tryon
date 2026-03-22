# 🚀 Deployment Guide

## Quick Deploy Options

### 1. Vercel (Recommended - 2 minutes)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd ai-hairstyle-tryon
vercel
```

Follow prompts and your app will be live at `https://ai-hairstyle-tryon.vercel.app`

**Why Vercel?**
- Automatic HTTPS (required for webcam)
- Zero config for Vite apps
- Free tier available
- Instant deployments

### 2. Netlify (Alternative)

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
cd ai-hairstyle-tryon
netlify deploy --prod
```

Or drag `dist/` folder to [Netlify Drop](https://app.netlify.com/drop)

### 3. GitHub Pages

Add to `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/ai-hairstyle-tryon"
}
```

Install gh-pages:
```bash
npm install --save-dev gh-pages
```

Add scripts to `package.json`:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

Deploy:
```bash
npm run deploy
```

**Note**: GitHub Pages requires HTTPS, which is provided automatically.

## Environment Setup

### Camera Permissions
The app requires:
- **HTTPS** (or localhost) for `getUserMedia` API
- Camera permissions granted by user
- Modern browser (Chrome 90+, Firefox 88+, Safari 14.1+)

### Build Configuration

Already configured in `vite.config.ts`:
```typescript
export default defineConfig({
  plugins: [react()],
  base: './', // Works for all deployment types
})
```

## Post-Deployment Checklist

- [ ] Test camera access on deployed URL
- [ ] Verify mobile responsiveness
- [ ] Check all hairstyle selections work
- [ ] Test capture and retake functionality
- [ ] Verify share button (shows alert in MVP)
- [ ] Add custom domain (optional)
- [ ] Set up analytics (Google Analytics, Plausible, etc.)

## Custom Domain

### Vercel:
1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records as shown

### Netlify:
1. Go to Domain Settings
2. Add custom domain
3. Configure DNS

## SSL/HTTPS

All recommended platforms provide automatic HTTPS. This is **required** for:
- Webcam access (`getUserMedia`)
- Modern browser security policies
- User trust and SEO

## Performance Tips

Already implemented in build:
- Code splitting
- Asset optimization
- Gzip compression
- Tree shaking

Production bundle size:
- HTML: 0.83 kB
- CSS: 6.87 kB (2.09 kB gzipped)
- JS: 195.02 kB (61.44 kB gzipped)

**Total**: ~64 kB gzipped - Excellent for initial load!

## Monitoring

Consider adding:
- **Analytics**: Google Analytics, Plausible
- **Error Tracking**: Sentry, LogRocket
- **Performance**: Web Vitals, Lighthouse CI

## Scaling Considerations

When adding real AI features:
- Use CDN for hairstyle assets
- Implement image optimization
- Consider serverless functions for processing
- Add Redis caching for processed images
- Use cloud storage (S3, Cloudinary) for user uploads

## Cost Estimates (with AI integration)

**Hosting**: $0-20/month (scales with traffic)
**AI APIs**: 
- Face detection: ~$0.001-0.01 per image
- Image processing: ~$0.01-0.05 per generation

**Projected costs at scale**:
- 1,000 users/month: ~$50-100
- 10,000 users/month: ~$200-500
- 100,000 users/month: ~$1,000-3,000

Revenue at $4.99/month with 10% conversion:
- 10,000 users = 1,000 paying = $4,990/month
- **ROI**: ~10x at scale

## Support & Updates

To update your deployed app:
```bash
git add .
git commit -m "Update: [your changes]"
git push origin master

# If using Vercel/Netlify with GitHub integration
# → Automatic deployment triggered!

# Or manually:
vercel --prod  # or netlify deploy --prod
```

---

**Your app is production-ready!** 🎉

The MVP is deployed. Next steps: integrate real AI, add premium features, start marketing!
