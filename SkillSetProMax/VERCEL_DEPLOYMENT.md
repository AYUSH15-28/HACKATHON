# Vercel Deployment Guide - SkillSetProMax

## Quick Summary

The SkillSetProMax project is now configured for Vercel deployment with proper environment variables and build configuration.

## What Was Updated

### 1. **vite.config.ts**
- Made `PORT` and `BASE_PATH` optional with defaults
- `PORT` defaults to 3000
- `BASE_PATH` defaults to "/"
- Allows build to succeed without these variables set

### 2. **.env.example**
- Added comprehensive documentation for all environment variables
- Includes links to API key sources
- Clear descriptions of what each variable does

### 3. **vercel.json** (New)
- Specifies build command: `npm run build`
- Sets output directory: `dist/public`
- Configures Vercel environment variables with descriptions
- Includes SPA rewrites for client-side routing

### 4. **README.md**
- Updated Tech Stack section with current technologies
- Added complete setup instructions
- Added Vercel deployment steps
- Included environment variable configuration guide

## Environment Variables Required

### For Vercel Dashboard

In **Settings → Environment Variables**, add:

```
VITE_YOUTUBE_API_KEY=<your_key>
VITE_GOOGLE_API_KEY=<your_key>
```

These variables:
- Are prefixed with `VITE_` (client-side accessible)
- Used by the app for YouTube video lookup and AI-powered features
- Must be set in Vercel dashboard for production builds

## Getting API Keys

### YouTube Data API v3
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable "YouTube Data API v3"
4. Create an API key in Credentials
5. Copy the key to `VITE_YOUTUBE_API_KEY`

### Google Generative AI (Gemini)
1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Click "Create API Key"
3. Copy the key to `VITE_GOOGLE_API_KEY`

## Deployment Steps

1. Push code to GitHub
2. Connect repository to Vercel (vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy (Vercel will auto-detect vite.config.ts)
5. Vercel will build using `npm run build` and serve from `dist/public`

## Troubleshooting

### Build fails with "PORT is required"
- ✅ Fixed: vite.config.ts now uses defaults (3000, "/")
- Make sure you have the latest version

### API keys not working in production
- ✅ Verify variables are in Vercel dashboard (not .env files)
- ✅ Check variable names match exactly: `VITE_YOUTUBE_API_KEY`, `VITE_GOOGLE_API_KEY`
- ✅ Redeploy after adding/changing variables

### "Cannot find module" errors during build
- ✅ Run `pnpm install` locally to ensure dependencies are correct
- ✅ Check pnpm-lock.yaml is committed to git

## Files Modified

- `skill-stack/vite.config.ts` - Made env vars optional
- `skill-stack/.env.example` - Added comprehensive documentation
- `skill-stack/vercel.json` - New Vercel configuration
- `README.md` - Updated setup and deployment instructions

## Next Steps

1. Get your API keys
2. Add them to Vercel dashboard
3. Push to GitHub
4. Deploy to Vercel
5. Test the application at your Vercel domain
