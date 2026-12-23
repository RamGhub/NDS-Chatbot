<?php
/**
 * NDS-Chatbot - per-client settings.
 * Copy to the PRIVATE folder next to the website folder (e.g. /home/<user>/domains/<site>/private/chatbot-config.php).
 * Never put this file inside public_html and never commit a real one to Git.
 * Secrets (OpenRouter key, SMTP password) are written separately by server/setup.php into chatbot-secrets.php.
 */
return [
    // ---- Client and bot ----
    'company_name'  => 'Acme Industries',
    'company_email' => 'hello@acme.example',            // shown to visitors for contact
    'site_url'      => 'https://acme.example',
    'bot_name'      => 'Aria',
    'allowed_origins' => ['https://acme.example', 'https://www.acme.example'],  // exact origins allowed to call chat.php
    'timezone'      => 'Asia/Kolkata',
    'language'      => 'English only, with British/Indian spelling',
    // 'welcome'    => "Hi, I'm Aria, Acme's AI assistant. ...",   // optional custom greeting
    'pricing_handoff' => true,     // true: never discuss prices; pricing questions become hot leads
    'extra_rules'   => "9. There is no phone number to share.\n10. Job seekers: point them to https://acme.example/careers/.",
    'knowledge_file' => __DIR__ . '/chatbot-knowledge.txt',   // or leave out to use server/data/knowledge.txt

    // ---- Lead gate ----
    'free_questions'      => 3,       // answers before the details form
    'business_email_only' => true,    // refuse Gmail, Yahoo and ~150k free/throwaway domains
    // Details form: 'required', 'optional' or 'off' for each field. Default is the business form below.
    // Consumer example: ['name' => 'required', 'phone' => 'required', 'email' => 'optional', 'company' => 'off', 'need' => 'off']
    'lead_fields' => ['name' => 'required', 'phone' => 'off', 'email' => 'required', 'company' => 'required', 'need' => 'required'],
    // 'phone_pattern' => '/^(?:\+?91|0)?[6-9]\d{9}$/',   // default: Indian mobile numbers
    // 'form_title' => 'Tell us a little about you',
    // 'field_labels' => ['need' => 'Which insurance are you looking for?'],

    // ---- AI (OpenRouter) ----
    'model'          => 'anthropic/claude-haiku-5.5',
    'fallback_model' => 'google/gemini-2.5-flash-lite',
    'monthly_cap_usd' => 5.40,        // about Rs 500; prepaid OpenRouter credits are a second hard stop
    'max_tokens'     => 450,

    // ---- Lead emails (SMTP). The password is entered on setup.php, not here. ----
    'smtp' => [
        'host' => 'smtp.gmail.com',   // Google Workspace; use the client's own SMTP otherwise
        'port' => 587,
        'username' => 'sales@acme.example',
        'from' => 'sales@acme.example',
        'to'   => ['sales@acme.example'],   // one or more recipients
    ],

    // ---- Abuse protection (defaults shown; usually leave as is) ----
    'anonymous_off'        => false,  // kill switch: true = only visitors with a business email can chat
    'daily_divisor'        => 20,     // daily allowance = monthly cap / 20
    'anon_daily_share'     => 0.6,    // anonymous share of the daily allowance
    'lead_daily_factor'    => 2.0,    // visitors with a business email: up to 2x the daily allowance
    'global_anon_per_min'  => 30,     // site-wide; exceeding starts a lockdown
    'global_anon_per_hour' => 300,
    'lockdown_minutes'     => 60,
    'anon_per_ip_day'      => 6,
    'anon_per_block_day'   => 20,
    'asks_per_ip_hour'     => 20,
    'asks_per_block_hour'  => 60,
    'asks_per_chat'        => 40,
    'min_seconds_between'  => 2,
    'leads_per_ip_day'     => 3,
    'leads_per_domain_day' => 5,      // only applies when business_email_only is on
    'leads_per_phone_day'  => 3,
    'max_message_chars'    => 500,
    'cache_hours'          => 24,
    'retention_days'       => 90,
    'idle_minutes'         => 15,
];
