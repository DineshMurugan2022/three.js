# Deployment Guide

## Deploying to Vercel

### Automatic Deployment (Recommended)
1. Go to [vercel.com](https://vercel.com)
2. Sign in or create an account
3. Click "New Project"
4. Import your GitHub repository (https://github.com/DineshMurugan2022/three.js)
5. Vercel will automatically detect the project settings:
   - Framework: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
6. Click "Deploy" and wait for the build to complete

### Manual Deployment
If you prefer to deploy manually:

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Login to your Vercel account:
   ```bash
   vercel login
   ```

3. Deploy the project:
   ```bash
   vercel
   ```

4. For subsequent deployments:
   ```bash
   vercel --prod
   ```

## Fixing Refresh Issues

The project is configured to handle refresh issues with:

1. `vercel.json` - Contains rewrite rules to handle client-side routing
2. `public/404.html` - Handles GitHub Pages refresh issues
3. `public/index.html` - Redirects for GitHub Pages

These configurations ensure that when users refresh the page or navigate directly to a route, they'll see the correct content.

## Environment Variables

If you need to add environment variables:
1. In Vercel dashboard, go to your project settings
2. Navigate to "Environment Variables"
3. Add your variables and redeploy

## Custom Domain

To use a custom domain:
1. In Vercel dashboard, go to your project
2. Click "Settings" then "Domains"
3. Add your custom domain
4. Follow the DNS configuration instructions

## Troubleshooting

### Build Issues
If you encounter build issues:
1. Check the build logs in Vercel dashboard
2. Ensure all dependencies are in package.json
3. Verify the build command in package.json

### Performance Issues
1. Check the Network tab in browser dev tools
2. Optimize large assets
3. Consider code splitting for large bundles

### WebGL Issues
The portfolio includes WebGL fallback detection:
- Users with incompatible hardware automatically see the fallback UI
- No additional configuration needed for this feature

## Updating the Deployment

To update your live site:
1. Push changes to your GitHub repository
2. Vercel will automatically deploy the new changes
3. Or run `vercel --prod` for manual deployment