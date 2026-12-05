<?php
require dirname(__DIR__) . '/wordpress-local/wordpress/wp-load.php';
$password = getenv('BOOM_NEW_ADMIN_PASSWORD');
if (!$password) {
    fwrite(STDERR, "Missing temporary password.\n");
    exit(1);
}
$user = get_user_by('login', 'boom_trial_admin');
if (!$user) {
    fwrite(STDERR, "Trial administrator not found.\n");
    exit(1);
}
wp_set_password($password, $user->ID);
echo "Trial administrator password updated.\n";
