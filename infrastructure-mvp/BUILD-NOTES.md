# Build Notes

## Development vs Production

### Development Server (✅ Works)
```bash
npm run dev
```

The development server works perfectly. All features are functional:
- Authentication (login/signup)
- Issue submission with image upload
- Issue list view
- Issue detail view
- Protected routes

### Production Build (⚠️ Requires Environment Variables)

The production build (`npm run build`) requires environment variables to be set. Since `.env.local` is gitignored and contains sensitive credentials, the build will fail in CI/CD without proper environment variable configuration.

**To build for production:**

1. Ensure your `.env.local` file has the correct values:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

2. For deployment platforms (Vercel, Netlify, etc.), add these as environment variables in your deployment settings.

3. Run the build:
```bash
npm run build
```

## Deployment Recommendations

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel project settings
4. Deploy automatically

### Other Platforms
- Ensure Node.js 18+ is available
- Set environment variables in platform settings
- Run `npm install && npm run build && npm start`

## Known Issues

### Middleware Deprecation Warning
Next.js 16.1 shows a warning about the `middleware` file convention. This is expected and doesn't affect functionality. The middleware works correctly for authentication.

### Multiple Lockfiles Warning
If you see warnings about multiple lockfiles, this is due to the project structure. It doesn't affect functionality but can be resolved by removing unused lockfiles outside the project directory.

## For Development (Day 1)

**You don't need to run the production build for Day 1 testing.** 

Just use:
```bash
npm run dev
```

This will start the development server on http://localhost:3000 with hot reloading and all features working.

