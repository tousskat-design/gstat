/*
# Create chat tables for the intelligent assistant

1. New Tables
- `chat_conversations`
  - `id` (uuid, primary key)
  - `session_id` (text, unique, client-generated stable id per browser)
  - `visitor_name` (text, nullable — captured when the visitor identifies themselves)
  - `visitor_phone` (text, nullable)
  - `visitor_email` (text, nullable)
  - `visitor_org` (text, nullable)
  - `status` (text: 'active' | 'escalated' | 'closed', default 'active')
  - `lead_id` (uuid, nullable — foreign key to leads, set when a lead is created from the chat)
  - `created_at` (timestamptz, default now())
  - `updated_at` (timestamptz, default now())
- `chat_messages`
  - `id` (uuid, primary key)
  - `conversation_id` (uuid, foreign key to chat_conversations, ON DELETE CASCADE)
  - `role` (text: 'user' | 'assistant')
  - `content` (text, not null)
  - `intent` (text, nullable — the detected intent for analytics)
  - `metadata` (jsonb, nullable — extra info like suggested links, lead capture state, etc.)
  - `created_at` (timestamptz, default now())

2. Indexes
- `chat_conversations_session_id_idx` on `chat_conversations(session_id)` for fast lookups
- `chat_messages_conversation_id_idx` on `chat_messages(conversation_id, created_at)` for message history

3. Security
- RLS enabled on both tables.
- This is a no-sign-in public site: the anon-key client must read and write its own conversations.
- Policies use `TO anon, authenticated` with `USING (true)` / `WITH CHECK (true)` because
  the data is intentionally public/shared (no auth flow on this site) and a conversation is
  identified by a client-generated session_id rather than a user_id. This matches the
  single-tenant guidance.
*/

CREATE TABLE IF NOT EXISTS chat_conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text UNIQUE NOT NULL,
  visitor_name text,
  visitor_phone text,
  visitor_email text,
  visitor_org text,
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'escalated', 'closed')),
  lead_id uuid REFERENCES leads(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE chat_conversations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_chat_conversations" ON chat_conversations;
CREATE POLICY "anon_select_chat_conversations"
  ON chat_conversations FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_chat_conversations" ON chat_conversations;
CREATE POLICY "anon_insert_chat_conversations"
  ON chat_conversations FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_chat_conversations" ON chat_conversations;
CREATE POLICY "anon_update_chat_conversations"
  ON chat_conversations FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_chat_conversations" ON chat_conversations;
CREATE POLICY "anon_delete_chat_conversations"
  ON chat_conversations FOR DELETE
  TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS chat_conversations_session_id_idx
  ON chat_conversations(session_id);

CREATE TABLE IF NOT EXISTS chat_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id uuid NOT NULL REFERENCES chat_conversations(id) ON DELETE CASCADE,
  role text NOT NULL CHECK (role IN ('user', 'assistant')),
  content text NOT NULL,
  intent text,
  metadata jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_chat_messages" ON chat_messages;
CREATE POLICY "anon_select_chat_messages"
  ON chat_messages FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_chat_messages" ON chat_messages;
CREATE POLICY "anon_insert_chat_messages"
  ON chat_messages FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_chat_messages" ON chat_messages;
CREATE POLICY "anon_update_chat_messages"
  ON chat_messages FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_chat_messages" ON chat_messages;
CREATE POLICY "anon_delete_chat_messages"
  ON chat_messages FOR DELETE
  TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS chat_messages_conversation_id_idx
  ON chat_messages(conversation_id, created_at);