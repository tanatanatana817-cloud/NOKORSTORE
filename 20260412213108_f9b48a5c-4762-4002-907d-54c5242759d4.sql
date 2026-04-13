
CREATE EXTENSION IF NOT EXISTS pg_cron;
CREATE EXTENSION IF NOT EXISTS pg_net;

SELECT cron.schedule(
  'poll-telegram-updates',
  '* * * * *',
  $$
  SELECT net.http_post(
    url := 'https://dnjgfazngrcpaghznzvr.supabase.co/functions/v1/telegram-poll',
    headers := '{"Content-Type": "application/json", "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRuamdmYXpuZ3JjcGFnaHpuenZyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU5OTU0MTQsImV4cCI6MjA5MTU3MTQxNH0.EmndPhtfWY0MmNETuOA1h1TA8T8Yo-ZjVQGGq5aRhT0"}'::jsonb,
    body := '{}'::jsonb
  ) AS request_id;
  $$
);
