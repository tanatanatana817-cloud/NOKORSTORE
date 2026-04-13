
-- Telegram bot state (singleton for tracking getUpdates offset)
CREATE TABLE public.telegram_bot_state (
  id INT PRIMARY KEY CHECK (id = 1),
  update_offset BIGINT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO public.telegram_bot_state (id, update_offset) VALUES (1, 0);

ALTER TABLE public.telegram_bot_state ENABLE ROW LEVEL SECURITY;

-- Telegram messages table
CREATE TABLE public.telegram_messages (
  update_id BIGINT PRIMARY KEY,
  chat_id BIGINT NOT NULL,
  from_username TEXT,
  from_first_name TEXT,
  text TEXT,
  ai_response TEXT,
  responded BOOLEAN NOT NULL DEFAULT false,
  raw_update JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_telegram_messages_chat_id ON public.telegram_messages (chat_id);
CREATE INDEX idx_telegram_messages_created_at ON public.telegram_messages (created_at DESC);

ALTER TABLE public.telegram_messages ENABLE ROW LEVEL SECURITY;

-- Allow service role full access (edge functions use service role)
-- No public policies needed for bot state
-- Messages readable for dashboard
CREATE POLICY "Messages are readable by authenticated users"
  ON public.telegram_messages FOR SELECT TO authenticated USING (true);
