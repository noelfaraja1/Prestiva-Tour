<?php
/**
 * Prestiva installer.
 *
 * Creates a fresh Laravel project, installs the API layer (Sanctum), copies the
 * Prestiva code (website + API) from ./overlay on top of it, configures the database,
 * migrates and seeds demo data.
 *
 *   php setup.php                       MySQL, project created in ./prestiva-api
 *   php setup.php --db=sqlite           No MySQL needed (quickest way to try it)
 *   php setup.php --target=../my-api    Choose the folder
 *   php setup.php --files-only          Only copy the overlay into an existing Laravel project
 *   php setup.php --no-seed             Skip demo data
 *   php setup.php --fresh               Drop all tables and rebuild (destructive)
 *
 * MySQL options (defaults suit XAMPP / Laragon / local MySQL):
 *   --db-host=127.0.0.1 --db-port=3306 --db-name=prestiva --db-user=root --db-pass=
 *
 * Needs: PHP 8.2+, Composer, and (for MySQL) a running MySQL server.
 */

if (PHP_SAPI !== 'cli') {
    exit("Run this from a terminal: php setup.php\n");
}

$opts = getopt('', [
    'target:', 'db:', 'db-host:', 'db-port:', 'db-name:', 'db-user:', 'db-pass:',
    'files-only', 'no-seed', 'fresh', 'help',
]);

if (isset($opts['help'])) {
    echo file_get_contents(__FILE__, false, null, 0, 1400), "\n";
    exit(0);
}

$here = __DIR__;
$overlay = $here . '/overlay';
$target = $opts['target'] ?? ($here . '/prestiva-api');
$driver = strtolower($opts['db'] ?? 'mysql');
$filesOnly = isset($opts['files-only']);
$seed = !isset($opts['no-seed']);
$fresh = isset($opts['fresh']);

$db = [
    'host' => $opts['db-host'] ?? '127.0.0.1',
    'port' => $opts['db-port'] ?? '3306',
    'name' => $opts['db-name'] ?? 'prestiva',
    'user' => $opts['db-user'] ?? 'root',
    'pass' => $opts['db-pass'] ?? '',
];

function say(string $m): void { echo "\n== {$m}\n"; }
function fail(string $m): never { fwrite(STDERR, "\nERROR: {$m}\n"); exit(1); }

function run(string $cmd, ?string $cwd = null): void
{
    echo "  $ {$cmd}\n";
    $proc = proc_open($cmd, [0 => STDIN, 1 => STDOUT, 2 => STDERR], $pipes, $cwd);
    if (!is_resource($proc)) fail("Could not start: {$cmd}");
    $code = proc_close($proc);
    if ($code !== 0) fail("Command failed ({$code}): {$cmd}");
}

function copyTree(string $from, string $to): int
{
    $count = 0;
    $it = new RecursiveIteratorIterator(
        new RecursiveDirectoryIterator($from, FilesystemIterator::SKIP_DOTS),
        RecursiveIteratorIterator::SELF_FIRST
    );
    foreach ($it as $item) {
        $rel = substr($item->getPathname(), strlen($from) + 1);
        $dest = $to . DIRECTORY_SEPARATOR . $rel;
        if ($item->isDir()) {
            if (!is_dir($dest)) mkdir($dest, 0775, true);
        } else {
            if (!is_dir(dirname($dest))) mkdir(dirname($dest), 0775, true);
            copy($item->getPathname(), $dest);
            $count++;
        }
    }
    return $count;
}

/** Set KEY=value in an .env file, adding the line if it is missing. */
function setEnv(string $file, string $key, string $value): void
{
    $text = file_exists($file) ? file_get_contents($file) : '';
    if (preg_match('/[\s#"\'=]/', $value) || $value === '') {
        $value = '"' . str_replace(['\\', '"', '$'], ['\\\\', '\\"', '\\$'], $value) . '"';
    }
    $line = "{$key}={$value}";
    $pattern = '/^#?\s*' . preg_quote($key, '/') . '=.*$/m';
    if (preg_match($pattern, $text)) {
        $text = preg_replace($pattern, str_replace(['\\', '$'], ['\\\\', '\\$'], $line), $text, 1);
    } else {
        $text = rtrim($text) . "\n{$line}\n";
    }
    file_put_contents($file, $text);
}

/** Add a snippet to config/cors.php-free apps: Laravel 11+ allows all origins by default, so nothing to do. */

if (!is_dir($overlay)) fail("Cannot find the overlay folder at {$overlay}. Run this script from the Prestiva folder.");
if (version_compare(PHP_VERSION, '8.2.0', '<')) fail('PHP 8.2 or newer is required. You have ' . PHP_VERSION . '.');

// 1. Laravel project ---------------------------------------------------------
if (!$filesOnly) {
    say('Checking Composer');
    exec('composer --version 2>&1', $out, $code);
    if ($code !== 0) fail('Composer is not installed or not on PATH. Get it from https://getcomposer.org');

    if (is_dir($target) && file_exists($target . '/artisan')) {
        say("Using existing Laravel project at {$target}");
    } else {
        say('Creating a fresh Laravel project (this takes a minute)');
        run('composer create-project laravel/laravel ' . escapeshellarg($target) . ' --no-interaction');
    }
    say('Installing the API layer (Sanctum)');
    run('php artisan install:api --no-interaction', $target);
} else {
    if (!file_exists($target . '/artisan')) fail("--files-only needs an existing Laravel project at {$target} (use --target).");
}

// 2. Overlay ----------------------------------------------------------------
say('Copying Prestiva code into the project');
$n = copyTree($overlay, $target);
echo "  copied {$n} files\n";

if ($filesOnly) {
    echo "\nDone (files only). Next: configure .env, then run: php artisan migrate --seed\n";
    exit(0);
}

// 3. Environment --------------------------------------------------------------
say('Configuring .env');
$env = $target . '/.env';
if (!file_exists($env) && file_exists($target . '/.env.example')) copy($target . '/.env.example', $env);
setEnv($env, 'APP_NAME', 'Prestiva');
setEnv($env, 'PAYMENT_DRIVER', 'mock');

// Picture sources for the fixed page images. Paste a link or a path inside /public after the "=".
// Leave empty to use the built-in illustration. See README: "Adding your pictures".
foreach (['IMAGE_HERO', 'IMAGE_WHY', 'IMAGE_PROMO'] as $key) {
    if (!preg_match('/^' . $key . '=/m', file_get_contents($env))) {
        file_put_contents($env, rtrim(file_get_contents($env)) . "\n{$key}=\n");
    }
}
foreach (['SITE_EMAIL', 'SITE_PHONE'] as $key) {
    if (!preg_match('/^' . $key . '=/m', file_get_contents($env))) {
        file_put_contents($env, rtrim(file_get_contents($env)) . "\n{$key}=\n");
    }
}

// Laravel ships a static robots.txt that would hide the generated one (which lists the sitemap).
if (file_exists($target . '/public/robots.txt')) {
    unlink($target . '/public/robots.txt');
}

if ($driver === 'sqlite') {
    setEnv($env, 'DB_CONNECTION', 'sqlite');
    $file = $target . '/database/database.sqlite';
    if (!file_exists($file)) touch($file);
    echo "  using SQLite ({$file})\n";
} else {
    setEnv($env, 'DB_CONNECTION', 'mysql');
    setEnv($env, 'DB_HOST', $db['host']);
    setEnv($env, 'DB_PORT', (string) $db['port']);
    setEnv($env, 'DB_DATABASE', $db['name']);
    setEnv($env, 'DB_USERNAME', $db['user']);
    setEnv($env, 'DB_PASSWORD', $db['pass']);

    say("Creating MySQL database '{$db['name']}' if needed");
    try {
        $pdo = new PDO("mysql:host={$db['host']};port={$db['port']}", $db['user'], $db['pass'], [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
        $safe = str_replace('`', '', $db['name']);
        $pdo->exec("CREATE DATABASE IF NOT EXISTS `{$safe}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
        echo "  database ready\n";
    } catch (Throwable $e) {
        fail("Could not reach MySQL ({$e->getMessage()}).\n"
           . "  Start MySQL (XAMPP / Laragon / service), or try: php setup.php --db=sqlite\n"
           . "  Wrong credentials? Use --db-user and --db-pass.");
    }
}

// 4. Key, migrate, seed -------------------------------------------------------
say('Generating app key');
run('php artisan key:generate --force', $target);

say($fresh ? 'Rebuilding the database' : 'Running migrations');
run('php artisan ' . ($fresh ? 'migrate:fresh' : 'migrate') . ' --force', $target);

if ($seed) {
    say('Seeding demo data');
    run('php artisan db:seed --force', $target);
}

say('Finished');
echo <<<TXT

  Start the site:     cd {$target} && php artisan serve
  Open:               http://127.0.0.1:8000          (website)
                      http://127.0.0.1:8000/api/health   (API)
  Run the tests:      cd {$target} && php artisan test
  Add pictures:       edit database/image-links.php, then
                      php artisan db:seed --class=ImageLinksSeeder

  Demo logins (password: password)
    admin@prestiva.test       customer@prestiva.test    corporate@prestiva.test
    organizer@prestiva.test   hotel@prestiva.test       transport@prestiva.test
    tours@prestiva.test       pending@prestiva.test (partner awaiting approval)

TXT;
