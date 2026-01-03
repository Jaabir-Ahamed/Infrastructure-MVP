-- Infrastructure MVP Database Schema
-- Run this SQL in your Supabase SQL Editor

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  role TEXT DEFAULT 'viewer' CHECK (role IN ('admin', 'viewer')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create infrastructure_issues table
CREATE TABLE IF NOT EXISTS infrastructure_issues (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  severity TEXT NOT NULL CHECK (severity IN ('Low', 'Medium', 'High')),
  latitude NUMERIC NOT NULL,
  longitude NUMERIC NOT NULL,
  image_url TEXT NOT NULL,
  status TEXT DEFAULT 'Reported' CHECK (status IN ('Reported', 'In Progress', 'Resolved')),
  reported_by UUID REFERENCES profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE infrastructure_issues ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view all profiles"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Infrastructure issues policies
CREATE POLICY "Anyone can view infrastructure issues"
  ON infrastructure_issues FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can insert infrastructure issues"
  ON infrastructure_issues FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Users can update own infrastructure issues"
  ON infrastructure_issues FOR UPDATE
  USING (auth.uid() = reported_by);

CREATE POLICY "Users can delete own infrastructure issues"
  ON infrastructure_issues FOR DELETE
  USING (auth.uid() = reported_by);

-- Create a function to automatically create a profile when a user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, role)
  VALUES (NEW.id, NEW.email, 'viewer');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create a trigger to call the function when a new user is created
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Create storage bucket for issue images
INSERT INTO storage.buckets (id, name, public)
VALUES ('issue-images', 'issue-images', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for issue-images bucket
CREATE POLICY "Anyone can view issue images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'issue-images');

CREATE POLICY "Authenticated users can upload issue images"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'issue-images' AND auth.uid() IS NOT NULL);

CREATE POLICY "Users can update own issue images"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'issue-images' AND auth.uid() IS NOT NULL);

CREATE POLICY "Users can delete own issue images"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'issue-images' AND auth.uid() IS NOT NULL);

