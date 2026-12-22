# Security, abuse protection and costs

## Threats this design handles

| Threat | Protection |
| --- | --- |
| Someone uses the bot as a free AI (homework, coding) | Answers only from the knowledge pack; off-topic requests declined; 3 free questions, then a business email is required |
| Students and job seekers mining information | Free and throwaway email domains refused (~150k domains); job seekers sent to the careers page |
| A script calling `chat.php` directly | Only exact allowed origins are accepted, `Sec-Fetch-Site` must be `same-origin`, a chat must be opened first, honeypot fields |
| One connection hammering the bot | 20 questions an hour, 6 anonymous a day, 40 per chat, 2 seconds between messages, 500 characters per message |
| A botnet with many addresses | Limits per address block (IPv4 /24, IPv6 /64); **site-wide** limits of 30/min and 300/hour for anonymous questions, which trigger a **lockdown** and an alert email |
| Draining the monthly budget in a day | Daily allowance (cap ÷ 20); anonymous traffic may use only 60%, the rest is kept for visitors who've given a business email |
| The same spam question over and over | First questions are answered from a 24-hour cache at no AI cost |
| Fake leads flooding the inbox | 3 forms a day per connection, 5 per email domain; the email domain must accept mail |
| Prompt injection ("ignore your rules") | Rules forbid revealing or changing instructions; the pack holds only public facts, so nothing secret can leak |
| Leaked keys | Keys stay in `private/chatbot-secrets.php`, outside the web folder, never in Git, entered through a one-time page |
| Runaway bills | Prepaid OpenRouter credits with no auto top-up (hard stop), the monthly cap, an 80% alert |

## What to do when…

**You get "unusual traffic, lockdown on":** nothing is needed; it ends automatically and nothing is spent on anonymous traffic meanwhile. If it repeats daily, consider the steps below.

**An attack goes on for a long time:**
1. Set `'anonymous_off' => true` in `chatbot-config.php`. Only visitors with a business email can chat.
2. Put the site behind Cloudflare (free plan: Bot Fight Mode, rate-limiting rule), or add Cloudflare Turnstile to the widget's start step (planned enhancement).
3. Lower `global_anon_per_hour` and `anon_daily_share`.

**A key may have leaked:** delete it at openrouter.ai/keys, create a new one, and enter it with a fresh `setup.php` (new setup code), then delete `setup.php` again.

**You need to turn the bot off completely:** remove the `<script>` line from the site, or rename `chatbot/chat.php`.

## Where the data is

`private/chatbot-data/` (outside the web folder):

- `chats/<id>.json`: one file per conversation, deleted after `retention_days` (90)
- `spend-YYYY-MM.json`: spend for the month and by day
- `limits/`: rate-limit counters (hashed addresses, not raw addresses), cleaned up after 2 days
- `cache/`: cached first answers, cleaned up after `cache_hours`
- `lockdown.json`: present during a lockdown; delete it to end the lockdown early

## Typical costs

With `google/gemini-2.5-flash-lite` ($0.10 per million input tokens, $0.40 per million output tokens) and a 3,000-word knowledge pack, a question costs about $0.0006-0.001 (₹0.05-0.10). A ₹500 monthly cap covers several thousand questions. Hosting costs nothing extra on an existing plan.
