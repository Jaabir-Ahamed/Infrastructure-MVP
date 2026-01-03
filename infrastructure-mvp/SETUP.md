# Infrastructure MVP - Day 1 Setup Guide

## 🎯 Overview
This is an infrastructure reporting MVP for the City of Fremont Public Works Department. Drone operators can upload images of potholes and infrastructure damage with GPS coordinates, and city officials can view, filter, and export reports.

## 📋 Prerequisites
- Node.js v18+ installed
- A Supabase account and project created
- npm or yarn package manager

## 🚀 Quick Start

### 1. Environment Variables Setup

**IMPORTANT:** Update your `.env.local` file with the following variables. Make sure to prefix them with `NEXT_PUBLIC_`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

You can find these values in your Supabase project settings:
1. Go to https://supabase.com/dashboard
2. Select your project
3. Navigate to Settings > API
4. Copy the Project URL and anon/public key

### 2. Database Setup

1. Go to your Supabase project's SQL Editor
2. Copy the contents of `database-migration.sql` in the root directory
3. Paste and execute the SQL in the SQL Editor

This will create:
- `profiles` table for user information
- `infrastructure_issues` table for issue reports
- Row Level Security (RLS) policies
- `issue-images` storage bucket for uploaded photos
- Automatic profile creation trigger for new users

### 3. Supabase Configuration

**Disable email confirmation (for MVP testing):**
1. Go to Authentication > Settings in Supabase dashboard
2. Under "Email Auth", toggle OFF "Enable email confirmations"
3. This allows immediate login after signup (re-enable for production)

### 4. Install Dependencies

```bash
cd infrastructure-mvp
npm install
```

### 5. Run Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## ✅ Day 1 Features Checklist

You should now be able to:

- [x] Sign up with email/password
- [x] Log in to the dashboard
- [x] Submit a new infrastructure issue with:
  - Title
  - Description (optional)
  - Severity (Low/Medium/High)
  - GPS coordinates (latitude/longitude)
  - Photo upload
- [x] View all issues in a table
- [x] Click on an issue to see details
- [x] Log out successfully

## 🧪 Testing the Application

### Test User Flow:
1. Navigate to http://localhost:3000 (redirects to login)
2. Click "Sign up" and create a test account
3. After signup, you'll be redirected to the dashboard
4. Click "+ New Issue" to submit a test report:
   - Title: "Large pothole on Main Street"
   - Severity: High
   - Latitude: 37.5485
   - Longitude: -121.9886
   - Upload a test image
5. View the issue in the dashboard table
6. Click "View" to see issue details
7. Test logout functionality

## 📁 Project Structure

```
infrastructure-mvp/
├── src/
│   ├── app/
│   │   ├── login/              # Login page
│   │   ├── signup/             # Signup page
│   │   ├── dashboard/          # Protected dashboard
│   │   │   ├── layout.tsx      # Dashboard layout with auth
│   │   │   ├── page.tsx        # Issues list view
│   │   │   ├── submit/         # Issue submission form
│   │   │   └── issues/[id]/    # Issue detail view
│   │   ├── globals.css         # Global styles + Shadcn theme
│   │   ├── layout.tsx          # Root layout
│   │   └── page.tsx            # Home (redirects)
│   ├── components/
│   │   └── ui/                 # Shadcn UI components
│   ├── lib/
│   │   ├── supabase/           # Supabase clients
│   │   │   ├── client.ts       # Browser client
│   │   │   ├── server.ts       # Server client
│   │   │   └── middleware.ts   # Auth middleware
│   │   └── utils.ts            # Utility functions
│   ├── types/
│   │   └── database.ts         # TypeScript database types
│   └── middleware.ts           # Next.js middleware
├── database-migration.sql      # Database schema
└── components.json             # Shadcn config
```

## 🔧 Technology Stack

- **Framework:** Next.js 14+ (App Router, TypeScript)
- **Database:** Supabase (PostgreSQL + Auth + Storage)
- **UI Components:** Shadcn/ui + Tailwind CSS
- **Authentication:** Supabase Auth (email/password)
- **File Storage:** Supabase Storage

## 🐛 Troubleshooting

### "User already registered" error
- This means email confirmation is enabled
- Go to Supabase > Authentication > Settings and disable email confirmations

### Images not uploading
- Check that the `issue-images` bucket exists in Supabase Storage
- Verify storage policies are set correctly (run the SQL migration)
- Check browser console for specific error messages

### Cannot access dashboard after login
- Ensure your environment variables are properly set with `NEXT_PUBLIC_` prefix
- Check that the middleware is running (restart dev server)
- Verify user session in browser dev tools > Application > Cookies

### Issues not displaying
- Check Supabase SQL Editor > Table Editor to see if data exists
- Verify RLS policies are configured correctly
- Check browser console and terminal for error messages

## 📝 Next Steps (Day 2)

- Add interactive map with Leaflet/Mapbox
- Filter and search functionality
- CSV/Excel export
- Status update workflow
- Admin role management
- Analytics dashboard

## 🔒 Security Notes

- Row Level Security (RLS) is enabled on all tables
- Storage bucket has proper access policies
- Authentication required for all issue operations
- Service role key should NEVER be exposed to the client

## 📞 Support

If you encounter any issues:
1. Check the Supabase logs in your dashboard
2. Review the browser console for client-side errors
3. Check the terminal for server-side errors
4. Ensure all environment variables are set correctly

