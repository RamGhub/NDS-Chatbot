<?php
/**
 * NDS-Chatbot - ONE-TIME setup page. The client (or you, with them present) enters the OpenRouter API key
 * and, optionally, the SMTP password. They are written to chatbot-secrets.php in the private folder,
 * never to Git. Protected by a setup code: generate one with `php tools/make-setup-code.php` and paste
 * its hash below. DELETE THIS FILE from the server once setup is done.
 */
declare(strict_types=1);
header('X-Robots-Tag: noindex');
header('Cache-Control: no-store');

const SETUP_HASH = 'PASTE_HASH_FROM_tools/make-setup-code.php';

function privateDir(): string {
    $docRoot = rtrim((string)($_SERVER['DOCUMENT_ROOT'] ?? ''), '/');
    $home = (string)(getenv('HOME') ?: '');
    foreach ([(string)(getenv('CHATBOT_PRIVATE_DIR') ?: ''), $docRoot !== '' ? dirname($docRoot) . '/private' : '', dirname(__DIR__, 2) . '/private', $home !== '' ? $home . '/private' : ''] as $d) {
        if ($d !== '' && is_file($d . '/chatbot-config.php')) return $d;
    }
    return '';
}

$msg = ''; $ok = false;
$priv = privateDir();
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    $code = strtoupper(trim((string)($_POST['code'] ?? '')));
    $key = trim((string)($_POST['key'] ?? ''));
    $smtp = (string)($_POST['smtp'] ?? '');
    if (strlen(SETUP_HASH) !== 64 || !hash_equals(SETUP_HASH, hash('sha256', $code))) {
        $msg = 'The setup code is not correct.';
    } elseif ($priv === '') {
        $msg = 'chatbot-config.php was not found in the private folder. Upload it first (see docs/DEPLOYMENT.md).';
    } elseif (!preg_match('/^sk-or-[A-Za-z0-9_\-]{20,200}$/', $key)) {
        $msg = 'That does not look like an OpenRouter API key (it starts with sk-or-).';
    } else {
        $ch = curl_init('https://openrouter.ai/api/v1/key');   // checks the key; costs nothing
        curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 15, CURLOPT_HTTPHEADER => ['Authorization: Bearer ' . $key]]);
        curl_exec($ch); $http = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE); curl_close($ch);
        if ($http !== 200) {
            $msg = 'OpenRouter did not accept this key (HTTP ' . $http . '). Copy it again from openrouter.ai/keys.';
        } else {
            $secrets = ['openrouter_key' => $key];
            if ($smtp !== '') $secrets['smtp'] = ['password' => $smtp];
            $php = "<?php\n// NDS-Chatbot secrets, written by setup.php on " . date('Y-m-d') . ". Never commit this file.\nreturn " . var_export($secrets, true) . ";\n";
            if (@file_put_contents($priv . '/chatbot-secrets.php', $php, LOCK_EX) !== false) {
                @chmod($priv . '/chatbot-secrets.php', 0600);
                $ok = true;
                $msg = 'Saved. The chatbot is connected. Now delete setup.php from the server.';
            } else {
                $msg = 'Could not write chatbot-secrets.php. Check the private folder permissions.';
            }
        }
    }
}
?><!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Chatbot setup</title>
<style>body{font-family:system-ui,sans-serif;background:#F7F8FA;color:#0F172A;display:flex;justify-content:center;padding:40px 16px}main{background:#fff;border:1px solid #E5E7EB;border-radius:20px;padding:32px;max-width:520px;width:100%}h1{margin:0 0 8px;font-size:26px}p{color:#475569;line-height:1.5}label{display:block;font-weight:600;margin:16px 0 6px}input{width:100%;box-sizing:border-box;border:1px solid #CBD5E1;border-radius:10px;padding:11px 12px;font-size:15px}button{margin-top:20px;width:100%;border:0;border-radius:12px;background:#3478C4;color:#fff;padding:13px;font-size:16px;font-weight:600;cursor:pointer}.msg{margin-top:16px;padding:12px;border-radius:10px;background:<?= $ok ? '#ECFDF5' : '#FEF2F2' ?>;color:<?= $ok ? '#065F46' : '#991B1B' ?>}</style>
</head><body><main>
<h1>Chatbot setup</h1>
<p>Enter the OpenRouter API key (and the email account's SMTP or app password, if lead emails need one). They are saved only in the private folder on this server and are not shown again.</p>
<form method="post" autocomplete="off">
<label for="code">Setup code</label><input id="code" name="code" required>
<label for="key">OpenRouter API key</label><input id="key" name="key" type="password" placeholder="sk-or-..." required>
<label for="smtp">SMTP / app password (optional)</label><input id="smtp" name="smtp" type="password">
<button type="submit">Save</button>
</form>
<?php if ($msg !== ''): ?><div class="msg"><?= htmlspecialchars($msg) ?></div><?php endif; ?>
</main></body></html>
