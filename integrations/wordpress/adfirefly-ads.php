<?php
/**
 * Plugin Name: AdFirefly Ads (80/20 Publisher Tag & Shortcode)
 * Description: Zero-CLS, cookie-free AdFirefly SSP ad tag shortcode and automatic /ads.txt line helper. Publishers keep 80% of cleared ad spend.
 * Version: 1.1.0
 * Author: AdFirefly
 * Author URI: https://adfirefly.com/publishers
 * License: MIT
 */

if (!defined('ABSPATH')) {
    exit;
}

add_shortcode('adfirefly', function ($atts) {
    $a = shortcode_atts([
        'pub'     => '',
        'slot'    => 'in-article',
        'size'    => '728x90,300x250',
        'format'  => '',
        'floor'   => '0.50',
        'refresh' => '',
    ], $atts, 'adfirefly');

    $pub = preg_replace('/[^a-zA-Z0-9_-]/', '', $a['pub']);
    if (!$pub) {
        return '';
    }

    wp_enqueue_script('adfirefly-tag', 'https://adfirefly.com/tag.js', [], null, true);

    $attrs = sprintf(
        'class="adfirefly-slot" data-publisher="%s" data-slot="%s" data-size="%s" data-floor="%s"',
        esc_attr($pub),
        esc_attr(sanitize_key($a['slot'])),
        esc_attr(preg_replace('/[^0-9x,]/i', '', $a['size'])),
        esc_attr(number_format(max(0, (float) $a['floor']), 2, '.', ''))
    );

    if (in_array($a['format'], ['native', 'banner'], true)) {
        $attrs .= sprintf(' data-format="%s"', esc_attr($a['format']));
    }
    if ((int) $a['refresh'] >= 30) {
        $attrs .= sprintf(' data-refresh="%d"', (int) $a['refresh']);
    }

    return sprintf('<ins %s></ins>', $attrs);
});

// Add async attribute to tag.js
add_filter('script_loader_tag', function ($tag, $handle, $src) {
    if ($handle === 'adfirefly-tag') {
        return '<script async src="' . esc_url($src) . '"></script>' . "\n";
    }
    return $tag;
}, 10, 3);
