<?php
$path = rawurldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH));
$file = __DIR__ . '/wordpress' . $path;
if (is_file($file) || is_dir($file)) {
    return false;
}
require __DIR__ . '/wordpress/index.php';
