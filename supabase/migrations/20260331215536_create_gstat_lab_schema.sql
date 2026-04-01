/*
  # G-Stat Lab Database Schema

  ## Overview
  Complete database schema for G-Stat Lab consulting firm website.
  Includes content management, lead capture, and admin functionality.

  ## New Tables

  ### Services
  - `id` (uuid, primary key)
  - `slug` (text, unique) - URL-friendly identifier
  - `title` (text) - Service name
  - `subtitle` (text) - Short description
  - `description` (text) - Full description
  - `problem` (text) - Problem this service solves
  - `solution` (text) - How we solve it
  - `impact` (text) - Expected impact
  - `icon` (text) - Icon name for UI
  - `category` (text) - architecture | intelligence | execution
  - `features` (jsonb) - Array of feature strings
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### Offers
  - `id` (uuid, primary key)
  - `slug` (text, unique)
  - `title` (text)
  - `subtitle` (text)
  - `description` (text)
  - `target_audience` (text)
  - `deliverables` (jsonb) - Array of deliverable strings
  - `expected_results` (jsonb) - Array of result strings
  - `price_range` (text)
  - `duration` (text)
  - `featured` (boolean)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### Projects
  - `id` (uuid, primary key)
  - `slug` (text, unique)
  - `title` (text)
  - `client` (text)
  - `industry` (text)
  - `problem` (text)
  - `intervention` (text)
  - `result` (text)
  - `metrics` (jsonb) - Array of {label, value} objects
  - `technologies` (jsonb) - Array of technology strings
  - `image_url` (text)
  - `featured` (boolean)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### Trainings
  - `id` (uuid, primary key)
  - `slug` (text, unique)
  - `title` (text)
  - `category` (text) - data-analysis | meal | office-tools | ai
  - `description` (text)
  - `objectives` (jsonb) - Array of objective strings
  - `target_audience` (text)
  - `duration` (text)
  - `level` (text) - beginner | intermediate | advanced
  - `practical_outcomes` (jsonb) - Array of outcome strings
  - `price` (text)
  - `next_session` (date)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### Testimonials
  - `id` (uuid, primary key)
  - `name` (text)
  - `role` (text)
  - `organization` (text)
  - `content` (text)
  - `rating` (integer) - 1-5
  - `image_url` (text)
  - `featured` (boolean)
  - `created_at` (timestamptz)

  ### Leads
  - `id` (uuid, primary key)
  - `name` (text)
  - `email` (text)
  - `phone` (text)
  - `organization` (text)
  - `need` (text)
  - `budget` (text)
  - `source` (text) - contact | quote | training | service | offer
  - `status` (text) - new | contacted | qualified | converted | lost
  - `notes` (text)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### Settings
  - `id` (uuid, primary key)
  - `key` (text, unique)
  - `value` (jsonb)
  - `updated_at` (timestamptz)

  ## Security
  - Enable RLS on all tables
  - Public read access for content tables (services, offers, projects, trainings, testimonials)
  - Authenticated-only write access for content tables
  - Public insert access for leads table (for contact forms)
  - Authenticated-only read/write access for leads and settings

  ## Notes
  - All tables use UUID primary keys
  - Timestamps default to now()
  - Content tables have slug fields for SEO-friendly URLs
  - JSONB fields for flexible array storage
*/

-- Create Services table
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  subtitle text NOT NULL,
  description text NOT NULL,
  problem text NOT NULL,
  solution text NOT NULL,
  impact text NOT NULL,
  icon text NOT NULL,
  category text NOT NULL CHECK (category IN ('architecture', 'intelligence', 'execution')),
  features jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read access for services"
  ON services FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can insert services"
  ON services FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update services"
  ON services FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete services"
  ON services FOR DELETE
  TO authenticated
  USING (true);

-- Create Offers table
CREATE TABLE IF NOT EXISTS offers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  subtitle text NOT NULL,
  description text NOT NULL,
  target_audience text NOT NULL,
  deliverables jsonb DEFAULT '[]'::jsonb,
  expected_results jsonb DEFAULT '[]'::jsonb,
  price_range text NOT NULL,
  duration text NOT NULL,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE offers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read access for offers"
  ON offers FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can insert offers"
  ON offers FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update offers"
  ON offers FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete offers"
  ON offers FOR DELETE
  TO authenticated
  USING (true);

-- Create Projects table
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  client text NOT NULL,
  industry text NOT NULL,
  problem text NOT NULL,
  intervention text NOT NULL,
  result text NOT NULL,
  metrics jsonb DEFAULT '[]'::jsonb,
  technologies jsonb DEFAULT '[]'::jsonb,
  image_url text,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read access for projects"
  ON projects FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can insert projects"
  ON projects FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update projects"
  ON projects FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete projects"
  ON projects FOR DELETE
  TO authenticated
  USING (true);

-- Create Trainings table
CREATE TABLE IF NOT EXISTS trainings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  category text NOT NULL CHECK (category IN ('data-analysis', 'meal', 'office-tools', 'ai')),
  description text NOT NULL,
  objectives jsonb DEFAULT '[]'::jsonb,
  target_audience text NOT NULL,
  duration text NOT NULL,
  level text NOT NULL CHECK (level IN ('beginner', 'intermediate', 'advanced')),
  practical_outcomes jsonb DEFAULT '[]'::jsonb,
  price text NOT NULL,
  next_session date,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE trainings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read access for trainings"
  ON trainings FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can insert trainings"
  ON trainings FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update trainings"
  ON trainings FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete trainings"
  ON trainings FOR DELETE
  TO authenticated
  USING (true);

-- Create Testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text NOT NULL,
  organization text NOT NULL,
  content text NOT NULL,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  image_url text,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read access for testimonials"
  ON testimonials FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can insert testimonials"
  ON testimonials FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update testimonials"
  ON testimonials FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete testimonials"
  ON testimonials FOR DELETE
  TO authenticated
  USING (true);

-- Create Leads table
CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  organization text,
  need text NOT NULL,
  budget text,
  source text NOT NULL CHECK (source IN ('contact', 'quote', 'training', 'service', 'offer')),
  status text DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'qualified', 'converted', 'lost')),
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can insert leads"
  ON leads FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Authenticated users can read leads"
  ON leads FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update leads"
  ON leads FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete leads"
  ON leads FOR DELETE
  TO authenticated
  USING (true);

-- Create Settings table
CREATE TABLE IF NOT EXISTS settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value jsonb DEFAULT '{}'::jsonb,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can read settings"
  ON settings FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert settings"
  ON settings FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update settings"
  ON settings FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete settings"
  ON settings FOR DELETE
  TO authenticated
  USING (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_services_slug ON services(slug);
CREATE INDEX IF NOT EXISTS idx_services_category ON services(category);
CREATE INDEX IF NOT EXISTS idx_offers_slug ON offers(slug);
CREATE INDEX IF NOT EXISTS idx_offers_featured ON offers(featured);
CREATE INDEX IF NOT EXISTS idx_projects_slug ON projects(slug);
CREATE INDEX IF NOT EXISTS idx_projects_industry ON projects(industry);
CREATE INDEX IF NOT EXISTS idx_projects_featured ON projects(featured);
CREATE INDEX IF NOT EXISTS idx_trainings_slug ON trainings(slug);
CREATE INDEX IF NOT EXISTS idx_trainings_category ON trainings(category);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_source ON leads(source);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at);
