# Deploying NDS-Chatbot for a new client

Expect about half a day for the first client and 2-3 hours after that, most of it on the knowledge pack.
The examples use Hostinger; any PHP 8 host with Apache works the same way.

## 0. What you need from the client

- [ ] Access to their hosting file manager or FTP (or they upload files themselves)
- [ ] The sales inbox that should receive leads, and SMTP details for sending (for Google Workspace: the account plus an **app password**)
- [ ] Their content: website pages, services, case studies, FAQs, contact details, what the bot must **not** say
- [ ] Decisions: bot name, brand colour, number of free questions, monthly budget, whether pricing is ever discussed
- [ ] An **OpenRouter account in their name**, with prepaid credits (they pay OpenRouter directly; auto top-up **off**)

## 1. Upload the server files

On the client's hosting:

```
public_html/
└── chatbot/
    ├── chat.php
    ├── setup.php          (temporary, deleted in step 5)
    ├── chatbot.js         (from widget/)
    ├── lib/               (PHPMailer, with its .htaccess)
    └── data/              (free-domains.txt, with its .htaccess)
```

Check that `https://<site>/chatbot/data/free-domains.txt` returns **403 Forbidden**. If it downloads, the host is ignoring `.htaccess`; block the folder in the server config before continuing.

## 2. Create the private folder and config

Next to `public_html` (not inside it), create `private/`:

```
domains/<site>/
├── public_html/
└── private/
    ├── chatbot-config.php      ← copy of config/chatbot-config.sample.php, filled in
    └── chatbot-knowledge.txt   ← the knowledge pack (step 3)
```

In `chatbot-config.php`, set at least `company_name`, `company_email`, `site_url`, `bot_name`, `allowed_origins` (every exact origin, e.g. `https://client.com` and `https://www.client.com`), `knowledge_file`, the `smtp` block (without the password) and `monthly_cap_usd`. Leave the protection settings at their defaults. See [CONFIGURATION.md](CONFIGURATION.md).

`chat.php` finds the private folder automatically (`../private` next to the web root). On unusual hosts, set the `CHATBOT_PRIVATE_DIR` environment variable.

## 3. Write the knowledge pack

Follow [KNOWLEDGE.md](KNOWLEDGE.md). Start from `server/data/knowledge.sample.txt`. Aim for 1,500-4,000 words: enough to answer well, small enough to keep each question cheap.

## 4. OpenRouter

The client (or you, sharing their screen) does this:

1. Sign up at openrouter.ai and buy credits, e.g. $5-10 (about ₹500-900). Keep auto top-up off: the balance is the hard spending limit.
2. Under **Settings → Privacy**, make sure prompts can't be used for training.
3. Under **Keys**, create a key named "<client> website chatbot". Optionally give the key its own credit limit.

## 5. Enter the secrets with setup.php

1. On your machine, run `php tools/make-setup-code.php`. It prints a **code** and a **hash**.
2. Paste the hash into `SETUP_HASH` at the top of the uploaded `chatbot/setup.php`.
3. Open `https://<site>/chatbot/setup.php`. Enter the code, the OpenRouter key and, if needed, the SMTP or app password. The page checks the key with OpenRouter before saving it to `private/chatbot-secrets.php`.
4. **Delete `chatbot/setup.php` from the server.**

Nobody needs to send keys or passwords by email or chat.

## 6. Add the widget to the site

Add one line before `</body>` on every page, or in the site's common footer or template:

```html
<script src="/chatbot/chatbot.js" defer
  data-endpoint="/chatbot/chat.php"
  data-name="Aria" data-company="Acme Industries"
  data-email="hello@acme.example" data-domain="acme.example"
  data-color="#0F766E" data-color-dark="#115E59"
  data-privacy="/privacy/"></script>
```

- **WordPress:** add it with a "header and footer scripts" plugin, or in the theme's footer.
- **Static or Astro sites:** put it in the base layout.
- **To try it on one hidden page first:** add the line only to a test page marked `noindex`.

## 7. Test before go-live

- [ ] `https://<site>/chatbot/chat.php` in a browser shows `{"ok":false,"configured":true,...}`
- [ ] `https://<site>/chatbot/data/free-domains.txt` gives 403, and so does the knowledge file if it's under `public_html`
- [ ] Ask 3 real questions: answers are correct, short and link the right pages
- [ ] Ask something off-topic ("write me a poem"): politely declined
- [ ] The 4th question shows the details form; a Gmail address is refused
- [ ] A work email is accepted and a "lead" email arrives in the sales inbox
- [ ] "How much does it cost?": no figures, and a "HOT lead" email arrives
- [ ] Check on a phone
- [ ] Add a chatbot section to the client's Privacy Policy (template below)

Testing uses up your own connection's anonymous allowance (6 questions a day). After that, fill in the form to keep testing.

## 8. Go live and hand over

- Add the script line to all pages.
- Tell the client what emails to expect: leads, HOT leads, "80% of budget", "unusual traffic, lockdown".
- Agree who tops up credits and who updates the knowledge pack.
- Record the deployment: client, site, bot name, model, monthly cap, date.

## Privacy Policy text (adapt per client)

> **Our website assistant.** If you chat with our AI assistant, your questions and its answers are processed by an AI model through OpenRouter, using only providers that do not store or train on the conversation. If you share your name, work email, company and need, we email them with the conversation to our team so we can reply. Chat records on our server are deleted automatically after 90 days.

## Updating a client later

- **Content changes:** edit `private/chatbot-knowledge.txt`. It takes effect immediately; cached answers refresh on their own because the cache is tied to the file's contents.
- **New version of NDS-Chatbot:** replace `chat.php`, `chatbot.js` and `lib/`. The config and data folders are untouched.
- **Budget:** change `monthly_cap_usd` and top up OpenRouter.
- **Turn off anonymous chat:** set `'anonymous_off' => true`.
