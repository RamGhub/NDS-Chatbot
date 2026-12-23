# Configuration reference

## Server: `private/chatbot-config.php`

A PHP file that returns an array. Template: `config/chatbot-config.sample.php`. Secrets are kept separately in `chatbot-secrets.php` (written by `setup.php`) and merged in at run time.

### Client and bot

| Key | Default | Meaning |
| --- | --- | --- |
| `company_name` | `Our company` | Used in the greeting, rules and emails |
| `company_email` | (empty) | Contact address the bot gives visitors |
| `site_url` | (empty) | Main site URL, used in rules and as the OpenRouter referrer |
| `bot_name` | `Nova` | The assistant's name |
| `allowed_origins` | `[]` | **Required.** Exact origins allowed to call `chat.php`, e.g. `['https://acme.com','https://www.acme.com']` |
| `timezone` | `Asia/Kolkata` | For email timestamps and daily budgets |
| `language` | `English only, with British/Indian spelling` | Language instruction given to the model |
| `welcome` | auto | Custom greeting |
| `gate_message` | auto | Text shown with the details form |
| `pricing_handoff` | `true` | `true`: never discuss prices; cost questions become hot leads. `false`: only prices written in the knowledge pack |
| `extra_rules` | (empty) | Extra numbered rules, e.g. "There is no phone number to share." |
| `knowledge_file` | `server/data/knowledge.txt` | Path to the knowledge pack. Keep it in `private/` |
| `handoff_pattern` | price/quote/meeting words | Regular expression; a visitor message that matches counts as a hot lead |

### Lead gate

| Key | Default | Meaning |
| --- | --- | --- |
| `free_questions` | 3 | Answers before the details form |
| `business_email_only` | `true` | Refuse free and throwaway email domains |
| `lead_fields` | name, email, company, need required | Each of `name`, `phone`, `email`, `company`, `need`: `'required'`, `'optional'` or `'off'`. The widget builds the form from this |
| `phone_pattern` | Indian mobile | Regular expression for the mobile number (spaces and dashes are removed first) |
| `form_title` | `Tell us a little about you` | Heading of the details form |
| `field_labels` | (built in) | Override field placeholders, e.g. `['need' => 'Which insurance do you need?']` |
| `lead_thanks` | auto | Message after the form is submitted |

### AI

| Key | Default | Meaning |
| --- | --- | --- |
| `model` | `anthropic/claude-haiku-5.5` | OpenRouter model ID ($0.10 / $0.50 per million tokens, Dec 2026) |
| `fallback_model` | `google/gemini-2.5-flash-lite` | Used automatically if the first model fails |
| `monthly_cap_usd` | 5.40 | Monthly spend cap in USD (5.40 is about ₹500) |
| `max_tokens` | 450 | Longest answer, in tokens |
| `history_messages` | 12 | Earlier messages sent along for context |
| `api_url` | OpenRouter | Only change for testing |

Check model IDs and prices at openrouter.ai/models before changing them. Pick models whose providers don't keep data; the gateway also asks OpenRouter for `data_collection: deny`.

### Email (`smtp`)

| Key | Example | Meaning |
| --- | --- | --- |
| `host` | `smtp.gmail.com` | SMTP server |
| `port` | 587 | 587 STARTTLS, or 465 SSL |
| `username` | `sales@acme.com` | Mailbox login |
| `password` | (from `setup.php`) | App password; stored in `chatbot-secrets.php` |
| `from` | `sales@acme.com` | Sender (must be allowed by the mailbox) |
| `to` | `['sales@acme.com']` | One or more recipients for leads and alerts |
| `secure`, `auth` | auto | Overrides, rarely needed |

### Abuse protection and housekeeping

| Key | Default | Meaning |
| --- | --- | --- |
| `anonymous_off` | `false` | **Kill switch.** Only visitors who've given a business email can chat |
| `daily_divisor` | 20 | Daily allowance = monthly cap ÷ this |
| `anon_daily_share` | 0.6 | Share of the daily allowance anonymous visitors may use |
| `lead_daily_factor` | 2.0 | Visitors with a business email may use up to this × the daily allowance |
| `global_anon_per_min` / `global_anon_per_hour` | 30 / 300 | Site-wide anonymous limits; going over starts a lockdown |
| `lockdown_minutes` | 60 | Length of an automatic lockdown |
| `anon_per_ip_day` / `anon_per_block_day` | 6 / 20 | Anonymous questions per connection or address block per day |
| `asks_per_ip_hour` / `asks_per_block_hour` | 20 / 60 | All questions per connection or address block per hour |
| `asks_per_chat` | 40 | Questions in one chat |
| `min_seconds_between` | 2 | Minimum gap between messages |
| `leads_per_ip_day` / `leads_per_domain_day` / `leads_per_phone_day` | 3 / 5 / 3 | Details forms per day (domain limit only with business-email mode) |
| `max_message_chars` | 500 | Longest visitor message |
| `cache_hours` | 24 | How long repeated first questions are answered from cache |
| `retention_days` | 90 | Chat logs are deleted after this |
| `idle_minutes` | 15 | Transcript email after this much inactivity |
| `data_dir` | `private/chatbot-data` | Where logs, counters, cache and spend are kept |
| `allowed_fetch_site` | `['same-origin']` | Add `'same-site'` if the widget runs on a subdomain |
| `dev` | `false` | **Local testing only**: allows localhost and skips the email-domain DNS check |

## Widget: `<script>` attributes

| Attribute | Default | Meaning |
| --- | --- | --- |
| `data-endpoint` | `/chatbot/chat.php` | URL of the gateway |
| `data-name` | `Assistant` | Bot name in the header |
| `data-company` | (empty) | Header subtitle "<company>'s AI assistant" |
| `data-email` | (empty) | Contact email in error messages; made clickable in answers |
| `data-domain` | current host | Links to this domain are made clickable |
| `data-color` / `data-color-dark` | `#3478C4` / `#2A6BB5` | Brand colour and hover colour |
| `data-label` | `Ask <name>` | Bubble text |
| `data-placeholder` | `Ask about our services…` | Input placeholder |
| `data-privacy` | (empty) | Privacy Policy link under the form |
| `data-font` | system font | CSS font-family |
| `data-offset-bottom` | `20` | Distance of the bubble from the bottom edge in pixels; raise it (e.g. `96`) if the site already has floating buttons there |
| `data-side` | `right` | `left` to place the bubble bottom-left |

The widget keeps the conversation in `sessionStorage` while the visitor moves between pages, and starts a new chat in a new tab or session.
