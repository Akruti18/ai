-- ═══════════════════════════════════════════════════════════
-- CLASSROOM QUIZ v2 — Performance Migration
-- Run this in: Supabase Dashboard → SQL Editor
-- (Run AFTER the original setup.sql)
-- ═══════════════════════════════════════════════════════════

-- 1. Create per-student vote table (replaces JSON-blob voting)
CREATE TABLE IF NOT EXISTS quiz_votes (
  question_index INT NOT NULL,
  student_id TEXT NOT NULL,
  vote INT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (question_index, student_id)
);

-- 2. Enable Row Level Security
ALTER TABLE quiz_votes ENABLE ROW LEVEL SECURITY;

-- 3. Public read/write policies (no login needed for quiz)
CREATE POLICY "Allow public read votes"
  ON quiz_votes FOR SELECT USING (true);

CREATE POLICY "Allow public insert votes"
  ON quiz_votes FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public update votes"
  ON quiz_votes FOR UPDATE USING (true) WITH CHECK (true);

CREATE POLICY "Allow public delete votes"
  ON quiz_votes FOR DELETE USING (true);

-- 4. Enable Realtime for vote table
ALTER PUBLICATION supabase_realtime ADD TABLE quiz_votes;

-- 5. RPC: Get tallied vote counts for a question (server-side aggregation)
CREATE OR REPLACE FUNCTION get_vote_tallies(q_index INT)
RETURNS TABLE(vote INT, count BIGINT)
LANGUAGE sql STABLE
AS $$
  SELECT vote, COUNT(*)
  FROM quiz_votes
  WHERE question_index = q_index
  GROUP BY vote
  ORDER BY vote;
$$;

-- 6. RPC: Clear all votes for a specific question
CREATE OR REPLACE FUNCTION clear_question_votes(q_index INT)
RETURNS void
LANGUAGE sql
AS $$
  DELETE FROM quiz_votes WHERE question_index = q_index;
$$;

-- 7. RPC: Clear ALL votes (for full quiz reset)
CREATE OR REPLACE FUNCTION clear_all_votes()
RETURNS void
LANGUAGE sql
AS $$
  DELETE FROM quiz_votes;
$$;

-- Done! Your quiz app v2 is ready.
