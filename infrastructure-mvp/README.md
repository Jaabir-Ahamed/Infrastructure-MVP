# 🏗️ Infrastructure Reporting MVP

A modern web application for the City of Fremont Public Works Department to manage infrastructure damage reports submitted by drone operators.

![Next.js](https://img.shields.io/badge/Next.js-16.1-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-green)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8)

## 🎯 Features (Day 1)

- ✅ **User Authentication** - Email/password signup and login
- ✅ **Issue Submission** - Upload infrastructure damage reports with photos and GPS coordinates
- ✅ **Issue Management** - View all reported issues in a clean table interface
- ✅ **Issue Details** - Click to view detailed information about each report
- ✅ **Image Upload** - Store photos in Supabase Storage
- ✅ **Protected Routes** - Secure dashboard with authentication middleware
- ✅ **Responsive Design** - Mobile-friendly interface with Shadcn/ui components

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- A Supabase account ([sign up here](https://supabase.com))

### 1. Clone and Install

```bash
cd infrastructure-mvp
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com/dashboard)
2. Go to Settings > API and copy your credentials
3. Update `.env.local` with your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
```

### 3. Run Database Migration

1. Open your Supabase project's SQL Editor
2. Copy and paste the contents of `database-migration.sql`
3. Click "Run" to execute

This creates:
- User profiles table
- Infrastructure issues table
- Storage bucket for images
- Row Level Security policies

### 4. Configure Authentication (Important!)

For MVP testing, disable email confirmation:

1. Go to Authentication > Settings in Supabase
2. Under "Email Auth", toggle OFF "Enable email confirmations"
3. Save changes

### 5. Start Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📖 Usage Guide

### First Time Setup

1. **Sign Up**: Create an account at `/signup`
2. **Login**: Sign in at `/login`
3. **Dashboard**: View all reported issues
4. **Submit Issue**: Click "+ New Issue" to report infrastructure damage

### Submitting an Issue

1. Navigate to `/dashboard/submit`
2. Fill in the required fields:
   - **Title**: Brief description (e.g., "Large pothole on Main Street")
   - **Description**: Optional detailed information
   - **Severity**: Low, Medium, or High
   - **Latitude**: GPS coordinate (e.g., 37.5485)
   - **Longitude**: GPS coordinate (e.g., -121.9886)
   - **Image**: Upload a photo (max 5MB)
3. Click "Submit Issue"

### Viewing Issues

- **List View**: Dashboard shows all issues in a table
- **Detail View**: Click "View" on any issue to see full details
- **Sorting**: Issues are sorted by date (newest first)

## 🏗️ Project Structure

```
infrastructure-mvp/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── login/               # Authentication pages
│   │   ├── signup/
│   │   ├── dashboard/           # Protected dashboard
│   │   │   ├── layout.tsx       # Auth-protected layout
│   │   │   ├── page.tsx         # Issues list
│   │   │   ├── submit/          # Issue submission form
│   │   │   └── issues/[id]/     # Issue detail page
│   │   ├── globals.css          # Global styles + Shadcn theme
│   │   └── layout.tsx           # Root layout
│   ├── components/
│   │   └── ui/                  # Shadcn UI components
│   ├── lib/
│   │   ├── supabase/            # Supabase configuration
│   │   │   ├── client.ts        # Browser client
│   │   │   ├── server.ts        # Server client
│   │   │   └── middleware.ts    # Auth middleware
│   │   └── utils.ts             # Helper functions
│   ├── types/
│   │   └── database.ts          # TypeScript types
│   └── middleware.ts            # Next.js middleware
├── database-migration.sql       # Database schema
├── SETUP.md                     # Detailed setup guide
└── README.md                    # This file
```

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 16** | React framework with App Router |
| **TypeScript** | Type-safe development |
| **Supabase** | Backend (PostgreSQL + Auth + Storage) |
| **Shadcn/ui** | UI component library |
| **Tailwind CSS** | Utility-first styling |
| **Radix UI** | Accessible component primitives |

## 🔒 Security Features

- **Row Level Security (RLS)**: Database-level access control
- **Protected Routes**: Middleware-based authentication
- **Secure Storage**: Image uploads with access policies
- **Type Safety**: Full TypeScript coverage
- **Environment Variables**: Sensitive data in `.env.local`

## 🐛 Troubleshooting

### Common Issues

**"User already registered" error**
- Disable email confirmation in Supabase Authentication settings

**Images not uploading**
- Verify `issue-images` bucket exists in Supabase Storage
- Check that storage policies were created (run SQL migration)

**Cannot access dashboard**
- Ensure environment variables have `NEXT_PUBLIC_` prefix
- Restart development server after changing `.env.local`
- Clear browser cookies and try logging in again

**TypeScript errors**
- Run `npm install` to ensure all dependencies are installed
- Check that `@supabase/ssr` and `@supabase/supabase-js` are installed

### Getting Help

1. Check browser console (F12) for client-side errors
2. Check terminal for server-side errors
3. Review Supabase logs in your dashboard
4. Ensure all migration SQL has been executed

## 📊 Database Schema

### `profiles` Table
- `id` (UUID) - References auth.users
- `email` (TEXT) - User email
- `role` (TEXT) - 'admin' or 'viewer'
- `created_at` (TIMESTAMP)

### `infrastructure_issues` Table
- `id` (UUID) - Primary key
- `title` (TEXT) - Issue title
- `description` (TEXT) - Optional details
- `severity` (TEXT) - 'Low', 'Medium', or 'High'
- `latitude` (NUMERIC) - GPS latitude
- `longitude` (NUMERIC) - GPS longitude
- `image_url` (TEXT) - Photo URL
- `status` (TEXT) - 'Reported', 'In Progress', or 'Resolved'
- `reported_by` (UUID) - References profiles
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

## 🎨 UI Components

Built with Shadcn/ui for a professional, government-appropriate interface:

- **Button** - Primary actions
- **Card** - Content containers
- **Input** - Text fields
- **Label** - Form labels
- **Select** - Dropdowns
- **Textarea** - Multi-line text
- **Table** - Data display
- **Badge** - Status indicators
- **Form** - Form management

## 🚧 Roadmap (Day 2+)

- [ ] Interactive map integration (Leaflet/Mapbox)
- [ ] Advanced filtering and search
- [ ] CSV/Excel export functionality
- [ ] Status update workflow
- [ ] Admin role management
- [ ] Email notifications
- [ ] Analytics dashboard
- [ ] Mobile app (React Native)

## 📝 Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 🤝 Contributing

This is an MVP project for the City of Fremont. For questions or contributions, please contact the development team.

## 📄 License

Proprietary - City of Fremont Public Works Department

---

**Built with ❤️ for the City of Fremont**
