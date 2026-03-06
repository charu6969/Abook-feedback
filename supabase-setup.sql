-- ============================================
-- ABOOK LANDING PAGE — SUPABASE DATABASE SETUP
-- ============================================
-- Run this in: Supabase Dashboard → SQL Editor → New Query → Paste → Run
-- ============================================

-- 1. WAITLIST TABLE
CREATE TABLE IF NOT EXISTS waitlist (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  role TEXT DEFAULT 'student',
  institution TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. FEEDBACK TABLE
CREATE TABLE IF NOT EXISTS feedback (
  id BIGSERIAL PRIMARY KEY,
  name TEXT DEFAULT '',
  email TEXT DEFAULT '',
  phone TEXT DEFAULT '',
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. ENABLE ROW LEVEL SECURITY
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;

-- 4. POLICIES: Allow anyone to INSERT (public form submissions)
CREATE POLICY "Allow public inserts on waitlist"
  ON waitlist FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public inserts on feedback"
  ON feedback FOR INSERT
  TO anon
  WITH CHECK (true);

-- 5. POLICIES: Allow anyone to read count (for waitlist counter)
CREATE POLICY "Allow public to count waitlist"
  ON waitlist FOR SELECT
  TO anon
  USING (true);

-- 6. POLICIES: Allow reading feedback (for admin panel — protected by app-level password)
CREATE POLICY "Allow public to read feedback"
  ON feedback FOR SELECT
  TO anon
  USING (true);

-- 7. CREATE INDEX for faster queries
CREATE INDEX IF NOT EXISTS idx_waitlist_created ON waitlist(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_feedback_created ON feedback(created_at DESC);

-- Done! Your tables are ready.
-- Waitlist signups and feedback will appear in: Table Editor → waitlist / feedback
