# NDS-Chatbot

A website AI assistant that answers prospective customers' questions from the client's own content, filters out non-business visitors, and turns real prospects into email leads, on ordinary shared hosting, for a few hundred rupees a month.

Built by **Novelty Data Solutions LLP**. Deployed as **Nova** on [novelty-data.com](https://novelty-data.com) (business leads, English) and **Roy** on nevergiveupinsurance.com (consumer insurance leads, English and Hindi), December 2026.

## What it does

- **Answers instantly, 24x7**, only from a knowledge pack you write for the client (services, case studies, FAQs, contact details). It declines off-topic requests (homework, coding, general chat).
- **Lead gate:** visitors get a few free questions (default 3), then a short form. Each client chooses the fields (name, mobile, email, company, need: each required, optional or off). Business clients can require a **business email**, refusing Gmail, Yahoo, Outlook.com and about 150,000 other free or throwaway domains; consumer clients can ask for **name and mobile** with email optional (Indian mobile numbers are checked).
- **Leads by email:** each lead, and later the full chat, is emailed to the client's sales inbox. Pricing questions and "Talk to our team" send a **HOT lead** email.
- **No pricing talk** by default: cost questions are handed to the sales team.
- **Spend control:** OpenRouter prepaid credits, a monthly cap, a daily allowance, an alert at 80%, and a polite "please email us" message at the cap.
- **Abuse protection:** site-wide limits with automatic lockdown, per-connection and per-address-block limits, pacing, browser-only requests, an answer cache, form limits and a kill switch. See [docs/SECURITY.md](docs/SECURITY.md).
- **Privacy:** only AI providers that don't store or train on prompts; chat logs deleted after 90 days; secrets outside the web folder and out of Git.

## How it works

```
Visitor's browser                Client's web hosting (PHP 8)                 OpenRouter
┌───────────────┐  JSON   ┌──────────────────────────────────┐  HTTPS  ┌──────────────────┐
│ chatbot.js    │ ──────▶ │ chatbot/chat.php  (the gateway)  │ ──────▶ │ low-cost model   │
│ bubble + chat │ ◀────── │  limits · gate · spend · cache   │ ◀────── │ + fallback model │
└───────────────┘         │  knowledge pack · lead emails    │         └──────────────────┘
                          └───────────────┬──────────────────┘
                                          │ private folder (outside public_html):
                                          │ chatbot-config.php, chatbot-secrets.php,
                                          │ chatbot-knowledge.txt, chatbot-data/ (logs, spend)
                                          ▼
                                   SMTP → sales inbox (leads, alerts)
```

No database, no Node server, no VPS: one PHP script, one JavaScript file and plain files in a private folder.

## Repository layout

| Path | What it is |
| --- | --- |
| `server/chat.php` | The gateway. Upload to the client's site, e.g. `public_html/chatbot/chat.php` |
| `server/setup.php` | One-time page to enter the OpenRouter key and SMTP password. Delete after use |
| `server/lib/` | PHPMailer 6.9 (LGPL-2.1) for sending email; web access blocked by `.htaccess` |
| `server/data/free-domains.txt` | Blocklist of free and throwaway email domains |
| `server/data/knowledge.sample.txt` | Example knowledge pack to copy and fill in |
| `widget/chatbot.js` | The chat widget: one file, no libraries, styled through `data-` attributes |
| `config/chatbot-config.sample.php` | Per-client settings template |
| `tools/make-setup-code.php` | Generates the one-time setup code for `setup.php` |
| `tools/build-blocklist.mjs` | Rebuilds the email blocklist from the open-source lists |
| `examples/index.html` | Minimal demo page |
| `docs/` | Deployment, configuration, knowledge pack and security guides |

## Deploying for a new client: the short version

1. Copy `server/` to the client's site as `public_html/chatbot/` and add `widget/chatbot.js` to the same folder.
2. Create the private folder next to `public_html`, copy `config/chatbot-config.sample.php` there as `chatbot-config.php`, and fill it in.
3. Write the knowledge pack (`chatbot-knowledge.txt`) from the client's website and sales material.
4. Client creates an OpenRouter account, buys credits and creates a key. Enter it on `setup.php`, then delete `setup.php`.
5. Add one `<script>` line to the site's pages and test.

The full step-by-step guide is in **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)**.

## Documentation

- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md): step-by-step for a new client, with a go-live checklist
- [docs/CONFIGURATION.md](docs/CONFIGURATION.md): every setting and widget option
- [docs/KNOWLEDGE.md](docs/KNOWLEDGE.md): writing a good knowledge pack
- [docs/SECURITY.md](docs/SECURITY.md): protections, the kill switch and incident handling

## Requirements

- PHP 8.0+ with `curl` and `openssl` (standard on Hostinger, GoDaddy, cPanel hosts)
- Apache, or another server that honours `.htaccess`. On Nginx, block `chatbot/data/` and `chatbot/lib/` in the server config
- An SMTP mailbox for lead emails (Google Workspace app password, Microsoft 365 or the host's mail)
- An OpenRouter account with prepaid credits

## Licences

NDS-Chatbot code: © Novelty Data Solutions LLP, all rights reserved. Third-party parts keep their own licences:
PHPMailer (LGPL-2.1, `server/lib/LICENSE-PHPMailer.txt`); email domain lists from the npm packages `free-email-domains` and `disposable-email-domains` (MIT).
