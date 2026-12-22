<?php
// Generates a one-time setup code for server/setup.php.
// Usage: php tools/make-setup-code.php
// Give the CODE to the person entering the keys; paste the HASH into SETUP_HASH in server/setup.php.
$code = strtoupper(bin2hex(random_bytes(4)));
echo "Setup code: {$code}\nHash:       " . hash('sha256', $code) . "\n";
