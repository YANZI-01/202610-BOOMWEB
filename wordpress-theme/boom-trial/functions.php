<?php
add_action('after_setup_theme', function () {
    add_theme_support('title-tag');
    add_post_type_support('page', 'excerpt');
});
add_action('wp_enqueue_scripts', function () {
    $manifest_path = get_template_directory() . '/assets/.vite/manifest.json';
    if (!file_exists($manifest_path)) {
        return;
    }
    $manifest = json_decode(file_get_contents($manifest_path), true);
    $entry = $manifest['index.html'] ?? null;
    if (!$entry) {
        return;
    }
    foreach ($entry['css'] ?? [] as $index => $file) {
        wp_enqueue_style('boom-trial-' . $index, get_template_directory_uri() . '/assets/' . $file, [], null);
    }
    wp_enqueue_script('boom-trial-app', get_template_directory_uri() . '/assets/' . $entry['file'], [], null, true);
    $front_page_id = (int) get_option('page_on_front');
    $pages = [
        '/' => $front_page_id ? get_post($front_page_id) : null,
        '/without-boom' => get_page_by_path('without-boom'),
        '/brand' => get_page_by_path('brand'),
    ];
    $content = [];
    foreach ($pages as $route => $page) {
        if (!$page || $page->post_status !== 'publish' || post_password_required($page)) {
            continue;
        }
        $content[$route] = [
            'title' => get_the_title($page),
            'intro' => wp_strip_all_tags($page->post_excerpt),
        ];
    }
    wp_add_inline_script('boom-trial-app', 'window.BOOM_WP_CONTENT=' . wp_json_encode($content, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) . ';', 'before');
});
add_action('wp_head', function () {
    $description = wp_strip_all_tags(get_post_field('post_excerpt', get_queried_object_id()));
    if ($description !== '') {
        echo '<meta name="description" content="' . esc_attr($description) . '">' . "\n";
    }
}, 1);
add_filter('script_loader_tag', function ($tag, $handle) {
    if ($handle === 'boom-trial-app') {
        return str_replace('<script ', '<script type="module" ', $tag);
    }
    return $tag;
}, 10, 2);
