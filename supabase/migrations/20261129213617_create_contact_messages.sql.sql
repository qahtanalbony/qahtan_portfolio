/*
# Create contact_messages table (single-tenant, no auth)

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key)
  - `name` (text, not null) — sender's full name
  - `email` (text, not null) — sender's email address
  - `subject` (text, not null) — message subject line
  - `message` (text, not null) — the message body
  - `created_at` (timestamptz, default now()) — submission timestamp

2. Security
- Enable RLS on `contact_messages`.
- Grant INSERT to `anon` + `authenticated` so visitors can submit the contact form
  without signing in. SELECT/UPDATE/DELETE are intentionally NOT granted to the
  public roles — only `service_role` can read or manage submissions.
- Add an INSERT-only policy for `anon, authenticated` with a basic WITH CHECK
  ensuring required fields are non-empty. This is a public contact form with no
  sign-in, so `TO anon, authenticated` is correct (see skill guidance).

3. Important notes
- No `user_id` column — this is a single-tenant public contact form, no accounts.
- No SELECT policy for anon/authenticated: visitors cannot read other people's
  messages. The owner reviews submissions via the Supabase dashboard / service role.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON contact_messages TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON contact_messages TO service_role;

DROP POLICY IF EXISTS "anon_insert_contact_message" ON contact_messages;
CREATE POLICY "anon_insert_contact_message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(trim(name)) > 0
  AND char_length(trim(email)) > 0
  AND char_length(trim(subject)) > 0
  AND char_length(trim(message)) > 0
);
