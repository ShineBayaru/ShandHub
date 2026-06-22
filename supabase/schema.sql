-- Supabase Database Schema for ShandHub

-- 1. Categories Table
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  icon VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Businesses Table
CREATE TABLE businesses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  description TEXT,
  phone VARCHAR(50),
  address TEXT,
  location_lat DECIMAL(10, 8),
  location_lng DECIMAL(11, 8),
  cover_image VARCHAR(255),
  gallery_images TEXT[], -- Array of image URLs for Premium
  social_facebook VARCHAR(255),
  social_instagram VARCHAR(255),
  is_premium BOOLEAN DEFAULT FALSE,
  premium_until TIMESTAMP WITH TIME ZONE,
  likes_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Posts Table (News, Deals, Jobs)
CREATE TYPE post_type AS ENUM ('deal', 'job', 'news', 'event');

CREATE TABLE posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
  type post_type NOT NULL,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  image_url VARCHAR(255),
  expires_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS (Row Level Security) Policies
-- For MVP, we'll allow public read access, but only authenticated (admin) can write.

-- Categories RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Categories are viewable by everyone" ON categories FOR SELECT USING (true);
CREATE POLICY "Only authenticated users can insert categories" ON categories FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Only authenticated users can update categories" ON categories FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Only authenticated users can delete categories" ON categories FOR DELETE USING (auth.role() = 'authenticated');

-- Businesses RLS
ALTER TABLE businesses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Businesses are viewable by everyone" ON businesses FOR SELECT USING (true);
CREATE POLICY "Only authenticated users can insert businesses" ON businesses FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Only authenticated users can update businesses" ON businesses FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Only authenticated users can delete businesses" ON businesses FOR DELETE USING (auth.role() = 'authenticated');

-- Posts RLS
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Posts are viewable by everyone" ON posts FOR SELECT USING (true);
CREATE POLICY "Only authenticated users can insert posts" ON posts FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Only authenticated users can update posts" ON posts FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Only authenticated users can delete posts" ON posts FOR DELETE USING (auth.role() = 'authenticated');

-- 4. Transit Schedules Table
CREATE TABLE transit_schedules (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  transit_type VARCHAR(50) NOT NULL, -- 'train' or 'bus'
  route_name VARCHAR(255) NOT NULL, -- e.g. 'Улаанбаатар - Сайншанд'
  schedule_number VARCHAR(50), -- e.g. '№286'
  departure_time TIME NOT NULL,
  arrival_time TIME NOT NULL,
  frequency VARCHAR(255) DEFAULT 'Өдөр бүр',
  price INTEGER,
  remarks TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Menu Items Table (for lunch menu comparisons)
CREATE TABLE menu_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  price INTEGER NOT NULL,
  description TEXT,
  image_url VARCHAR(255),
  is_today_special BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS for Transit Schedules
ALTER TABLE transit_schedules ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Transit schedules are viewable by everyone" ON transit_schedules FOR SELECT USING (true);
CREATE POLICY "Only authenticated users can insert transit_schedules" ON transit_schedules FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Only authenticated users can update transit_schedules" ON transit_schedules FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Only authenticated users can delete transit_schedules" ON transit_schedules FOR DELETE USING (auth.role() = 'authenticated');

-- RLS for Menu Items
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Menu items are viewable by everyone" ON menu_items FOR SELECT USING (true);
CREATE POLICY "Only authenticated users can insert menu_items" ON menu_items FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Only authenticated users can update menu_items" ON menu_items FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Only authenticated users can delete menu_items" ON menu_items FOR DELETE USING (auth.role() = 'authenticated');

