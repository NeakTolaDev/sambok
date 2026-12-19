<?php
/** Don't load directly */
defined( 'ABSPATH' ) || exit;

define( 'SAMBOK_THEME_VERSION', '1.0.0' );
define( 'SAMBOK_THEME_DIR', trailingslashit( get_template_directory() ) );
define( 'SAMBOK_THEME_URI', trailingslashit( esc_url( get_template_directory_uri() ) ) );
define( 'SAMBOK_CHILD_THEME_DIR', trailingslashit( get_stylesheet_directory() ) );
define( 'SAMBOK_CHILD_THEME_URI', trailingslashit( esc_url( get_stylesheet_directory_uri() ) ) );
defined( 'SAMBOK_TOS_ID' ) || define( 'SAMBOK_TOS_ID', 'sambok_theme_options' );

require_once SAMBOK_THEME_DIR . 'includes/core-functions.php';
require_once SAMBOK_THEME_DIR . 'includes/file.php';