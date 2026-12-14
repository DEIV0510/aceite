<?php
/**
 * Plugin Name:       El Tesoro — Web
 * Description:       Web de El Tesoro (portada, catálogo, fichas de producto, industria, food service, calidad y contacto). Se publica desde Ajustes → Web El Tesoro.
 * Version:           __ETW_VERSION__
 * Requires at least: 6.0
 * Requires PHP:      7.4
 * Author:            El Tesoro
 * License:           Propietaria
 *
 * Las páginas son HTML ya compilado (pages/) y los recursos estáticos (site/)
 * los sirve el servidor directamente. Este archivo solo decide qué página
 * corresponde a cada dirección. No toca el tema, Elementor ni el contenido de
 * WordPress: al desactivar el plugin vuelve la web anterior.
 *
 * Estados (opción etw_live):
 * - Vista previa (por defecto): solo los administradores conectados ven la web nueva.
 * - Publicada: todos los visitantes. Las direcciones de la web anterior que ya
 *   no existen redirigen a su equivalente o muestran la página 404 nueva.
 */

defined( 'ABSPATH' ) || exit;

define( 'ETW_VERSION', '__ETW_VERSION__' );
define( 'ETW_OPTION', 'etw_live' );
define( 'ETW_DIR', __DIR__ );

add_action( 'init', 'etw_route', 0 );
add_action( 'template_redirect', 'etw_fallback', 0 );
add_filter( 'robots_txt', 'etw_robots', 99, 2 );
add_filter( 'wp_sitemaps_enabled', 'etw_sitemaps_enabled', 99 );
add_action( 'admin_menu', 'etw_admin_menu' );
add_action( 'admin_init', 'etw_admin_init' );
add_action( 'admin_post_etw_upload_img', 'etw_handle_img_upload' );
add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), 'etw_action_links' );
add_action( 'add_option_' . ETW_OPTION, 'etw_purge_cache' );
add_action( 'update_option_' . ETW_OPTION, 'etw_purge_cache' );
register_activation_hook( __FILE__, 'etw_purge_cache' );
register_deactivation_hook( __FILE__, 'etw_purge_cache' );

function etw_is_live() {
	return (bool) get_option( ETW_OPTION, false );
}

/** ¿Ve esta petición la web nueva? (publicada, o administrador en vista previa) */
function etw_applies() {
	return etw_is_live() || current_user_can( 'manage_options' );
}

/** Solo las peticiones normales de páginas que pasan por index.php. */
function etw_is_front_request() {
	if ( is_admin() || wp_doing_ajax() || wp_doing_cron() ) {
		return false;
	}
	if ( ( defined( 'REST_REQUEST' ) && REST_REQUEST ) || ( defined( 'WP_CLI' ) && WP_CLI ) || ( defined( 'XMLRPC_REQUEST' ) && XMLRPC_REQUEST ) ) {
		return false;
	}
	$script = isset( $_SERVER['SCRIPT_NAME'] ) ? basename( (string) $_SERVER['SCRIPT_NAME'] ) : 'index.php';
	if ( 'index.php' !== $script ) {
		return false; // wp-login.php, wp-signup.php, xmlrpc.php…
	}
	$method = isset( $_SERVER['REQUEST_METHOD'] ) ? strtoupper( (string) $_SERVER['REQUEST_METHOD'] ) : 'GET';
	return 'GET' === $method || 'HEAD' === $method;
}

/** Ruta pedida, sin la subcarpeta de WordPress si la hubiera. null = no es de este sitio. */
function etw_request_path() {
	$uri  = isset( $_SERVER['REQUEST_URI'] ) ? (string) $_SERVER['REQUEST_URI'] : '/';
	$path = (string) wp_parse_url( $uri, PHP_URL_PATH );
	$base = rtrim( (string) wp_parse_url( home_url( '/' ), PHP_URL_PATH ), '/' );
	if ( '' !== $base ) {
		if ( $path !== $base && 0 !== strpos( $path, $base . '/' ) ) {
			return null;
		}
		$path = (string) substr( $path, strlen( $base ) );
	}
	return '' === $path ? '/' : $path;
}

/** Decide si la petición es de la web nueva y, si lo es, la sirve y termina. */
function etw_route() {
	if ( ! etw_is_front_request() || ! etw_applies() ) {
		return;
	}
	$path = etw_request_path();
	if ( null === $path ) {
		return;
	}

	// www.aceiteeltesoro.com → aceiteeltesoro.com (misma ruta y parámetros).
	$host = isset( $_SERVER['HTTP_HOST'] ) ? strtolower( (string) $_SERVER['HTTP_HOST'] ) : '';
	$home = strtolower( (string) wp_parse_url( home_url( '/' ), PHP_URL_HOST ) );
	if ( '' !== $home && 'www.' . $home === $host ) {
		$uri = isset( $_SERVER['REQUEST_URI'] ) ? (string) $_SERVER['REQUEST_URI'] : '/';
		etw_clean_buffers();
		header( 'X-LiteSpeed-Cache-Control: no-cache' );
		wp_redirect( 'https://' . $home . $uri, 301, 'El Tesoro' );
		exit;
	}

	// Portada (sin parámetros propios de WordPress: búsquedas, vistas previas…).
	if ( '/' === $path ) {
		if ( etw_is_plain_request() ) {
			etw_send( ETW_DIR . '/pages/index.html', 'text/html; charset=UTF-8', 200 );
		}
		return;
	}

	if ( '/sitemap.xml' === $path ) {
		etw_send( ETW_DIR . '/pages/sitemap.xml', 'application/xml; charset=UTF-8', 200 );
	}

	// Direcciones de la web anterior que ya no existen.
	$to = etw_redirect_target( $path );
	if ( null !== $to ) {
		etw_redirect( $to, 301, false );
	}

	// Páginas de la web nueva: /slug/ o /slug/sub/.
	if ( ! preg_match( '#^(/[a-z0-9][a-z0-9-]*)+/?$#', $path ) ) {
		return; // wp-content, archivos, etc.: siguen siendo de WordPress o del servidor.
	}
	$dir = ETW_DIR . '/pages' . rtrim( $path, '/' );
	if ( ! is_file( $dir . '/index.html' ) ) {
		return; // Lo resuelve WordPress; si no es nada, etw_fallback() muestra el 404 nuevo.
	}
	if ( '/' !== substr( $path, -1 ) ) {
		etw_redirect( $path . '/', 301, true );
	}
	etw_send( $dir . '/index.html', 'text/html; charset=UTF-8', 200 );
}

/**
 * Publicada, cualquier otra dirección pública de la web anterior (entradas,
 * archivos, adjuntos, búsquedas) muestra el 404 de la web nueva. Los usuarios
 * conectados siguen viendo WordPress para poder editar y previsualizar.
 */
function etw_fallback() {
	if ( ! etw_is_live() || is_user_logged_in() || ! etw_is_front_request() ) {
		return;
	}
	if ( is_robots() || is_favicon() || is_preview() || is_customize_preview() ) {
		return;
	}
	etw_not_found();
}

/** Destino de una dirección antigua (redirects.json, generado desde vercel.json). */
function etw_redirect_target( $path ) {
	static $map = null;
	if ( null === $map ) {
		$json = @file_get_contents( ETW_DIR . '/pages/redirects.json' ); // phpcs:ignore
		$map  = $json ? json_decode( $json, true ) : array();
		if ( ! is_array( $map ) ) {
			$map = array();
		}
	}
	$key = '/' === $path ? '/' : rtrim( $path, '/' );
	if ( isset( $map['exact'][ $key ] ) ) {
		return $map['exact'][ $key ];
	}
	if ( ! empty( $map['prefix'] ) ) {
		foreach ( $map['prefix'] as $prefix => $to ) {
			if ( $key === $prefix || 0 === strpos( $key, $prefix . '/' ) ) {
				return $to;
			}
		}
	}
	return null;
}

/** Sin parámetros de WordPress (búsquedas, vistas previas, IDs…). */
function etw_is_plain_request() {
	$wp_keys = array( 's', 'p', 'page_id', 'preview', 'preview_id', 'preview_nonce', 'attachment_id', 'cat', 'tag', 'author', 'feed', 'm', 'post_type', 'name', 'pagename', 'rest_route', 'sitemap', 'sitemap-subtype', 'sitemap-stylesheet', 'elementor-preview', 'elementor_library', 'customize_changeset_uuid', 'customize_theme', 'doing_wp_cron', 'litespeed_action' );
	foreach ( $wp_keys as $key ) {
		if ( isset( $_GET[ $key ] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
			return false;
		}
	}
	return true;
}

function etw_clean_buffers() {
	while ( ob_get_level() > 0 ) {
		ob_end_clean();
	}
}

/** $to puede llevar #ancla. $keep_query: conservar ?utm=… de la petición. */
function etw_redirect( $to, $status, $keep_query ) {
	$query = isset( $_SERVER['QUERY_STRING'] ) ? (string) $_SERVER['QUERY_STRING'] : '';
	$hash  = '';
	if ( false !== strpos( $to, '#' ) ) {
		list( $to, $hash ) = explode( '#', $to, 2 );
		$hash = '#' . $hash;
	}
	$url = home_url( $to ) . ( $keep_query && '' !== $query ? '?' . $query : '' ) . $hash;
	etw_clean_buffers();
	etw_drop_cookies();
	header( 'X-LiteSpeed-Cache-Control: no-cache' );
	wp_redirect( $url, $status, 'El Tesoro' );
	exit;
}

/** La web no usa cookies: a los visitantes sin sesión no se les envía ninguna. */
function etw_drop_cookies() {
	if ( ! is_user_logged_in() ) {
		header_remove( 'Set-Cookie' );
	}
}

function etw_not_found() {
	etw_send( ETW_DIR . '/pages/404.html', 'text/html; charset=UTF-8', 404 );
}

/** Envía un archivo de pages/ con las cabeceras de la web y termina. */
function etw_send( $file, $type, $status ) {
	etw_clean_buffers();
	etw_drop_cookies();
	$cacheable = ( 200 === $status ) && etw_is_live() && ! is_user_logged_in();
	status_header( $status );
	header( 'Content-Type: ' . $type );
	header( 'X-Content-Type-Options: nosniff' );
	header( 'Referrer-Policy: strict-origin-when-cross-origin' );
	header( 'X-Frame-Options: DENY' );
	header( 'Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()' );
	header( 'Cross-Origin-Opener-Policy: same-origin' );
	// El resto de la política (scripts, imágenes, conexiones) va en el <meta> de cada página.
	header( "Content-Security-Policy: frame-ancestors 'none'; base-uri 'self'; object-src 'none'" );
	if ( is_ssl() ) {
		header( 'Strict-Transport-Security: max-age=31536000' );
	}
	if ( $cacheable ) {
		header( 'Cache-Control: public, max-age=0, must-revalidate' );
		header( 'X-LiteSpeed-Cache-Control: public,max-age=604800' );
		header( 'X-LiteSpeed-Tag: ' . etw_lscache_tags() );
	} else {
		nocache_headers();
		header( 'X-LiteSpeed-Cache-Control: no-cache' );
	}
	header( 'Content-Length: ' . filesize( $file ) );
	$method = isset( $_SERVER['REQUEST_METHOD'] ) ? strtoupper( (string) $_SERVER['REQUEST_METHOD'] ) : 'GET';
	if ( 'HEAD' !== $method ) {
		readfile( $file ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	}
	exit;
}

function etw_robots( $output, $is_public ) {
	if ( ! etw_is_live() || ! $is_public ) {
		return $output;
	}
	return rtrim( $output ) . "\nSitemap: " . home_url( '/sitemap.xml' ) . "\n";
}

/** Publicada, el mapa del sitio es el de la web nueva (/sitemap.xml), no el de WordPress. */
function etw_sitemaps_enabled( $enabled ) {
	return etw_is_live() ? false : $enabled;
}

/*
 * Imágenes. Van en wp-content/uploads/el-tesoro-web/img/ (no dentro del
 * plugin): así sobreviven al actualizar el plugin y el ZIP del plugin es
 * pequeño. Se suben por partes desde Ajustes → Web El Tesoro.
 */

function etw_img_dir() {
	$up = wp_upload_dir( null, false );
	return trailingslashit( $up['basedir'] ) . 'el-tesoro-web/img';
}

/** Imágenes que la web espera (pages/img-manifest.json: nombre → md5). */
function etw_img_manifest() {
	$json = @file_get_contents( ETW_DIR . '/pages/img-manifest.json' ); // phpcs:ignore
	$map  = $json ? json_decode( $json, true ) : array();
	return is_array( $map ) ? $map : array();
}

/** Nombres de las imágenes que faltan o no coinciden con esta versión. */
function etw_img_pending() {
	$dir     = etw_img_dir();
	$pending = array();
	foreach ( etw_img_manifest() as $name => $md5 ) {
		$file = $dir . '/' . $name;
		if ( ! is_file( $file ) || md5_file( $file ) !== $md5 ) {
			$pending[] = $name;
		}
	}
	return $pending;
}

function etw_handle_img_upload() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Sin permiso.' );
	}
	check_admin_referer( 'etw_upload_img' );
	$back = admin_url( 'options-general.php?page=el-tesoro-web' );
	$tmp  = isset( $_FILES['etw_zip']['tmp_name'] ) ? (string) $_FILES['etw_zip']['tmp_name'] : '';
	if ( '' === $tmp || ! is_uploaded_file( $tmp ) ) {
		wp_safe_redirect( add_query_arg( 'etw_msg', 'nofile', $back ) );
		exit;
	}
	if ( ! class_exists( 'ZipArchive' ) ) {
		wp_safe_redirect( add_query_arg( 'etw_msg', 'nozip', $back ) );
		exit;
	}
	$zip = new ZipArchive();
	if ( true !== $zip->open( $tmp ) ) {
		wp_safe_redirect( add_query_arg( 'etw_msg', 'badzip', $back ) );
		exit;
	}
	$dir = etw_img_dir();
	wp_mkdir_p( $dir );
	etw_img_htaccess( dirname( $dir ) );
	$manifest = etw_img_manifest();
	$n        = 0;
	for ( $i = 0; $i < $zip->numFiles; $i++ ) {
		$name = (string) $zip->getNameIndex( $i );
		// Solo imágenes planas dentro de img/: nada de subcarpetas, «..» ni otros tipos.
		if ( ! preg_match( '#^img/([a-z0-9][a-z0-9._-]*\.(?:avif|webp|jpe?g|png))$#i', $name, $m ) || false !== strpos( $name, '..' ) ) {
			continue;
		}
		// Y solo las que la web espera, con su huella exacta (ningún otro archivo entra al servidor).
		if ( ! isset( $manifest[ $m[1] ] ) ) {
			continue;
		}
		$stat = $zip->statIndex( $i );
		if ( ! $stat || $stat['size'] > 15 * 1024 * 1024 ) {
			continue;
		}
		$data = $zip->getFromIndex( $i );
		if ( false === $data || md5( $data ) !== $manifest[ $m[1] ] ) {
			continue;
		}
		if ( false !== file_put_contents( $dir . '/' . $m[1], $data ) ) { // phpcs:ignore
			$n++;
		}
	}
	$zip->close();
	etw_purge_cache();
	wp_safe_redirect( add_query_arg( array( 'etw_msg' => 'ok', 'etw_n' => $n ), $back ) );
	exit;
}

/**
 * Tipos, caché y seguridad de la carpeta de imágenes (Apache/LiteSpeed): sin
 * listado de archivos, sin ejecutar scripts y solo se sirven imágenes.
 * Se reescribe si cambia (así una versión nueva del plugin actualiza las reglas).
 */
function etw_img_htaccess( $dir ) {
	$rules = "# El Tesoro — imágenes de la web. Solo imágenes; nada se ejecuta aquí.\n"
		. "Options -Indexes\n"
		. "<IfModule mod_authz_core.c>\n  <FilesMatch \"\\.(?i:php[0-9]?|phtml|phar|pl|py|cgi|sh|shtml|htm|html|svg|js)$\">\n    Require all denied\n  </FilesMatch>\n</IfModule>\n"
		. "<IfModule mod_mime.c>\n  AddType image/avif .avif\n  AddType image/webp .webp\n</IfModule>\n"
		. "<IfModule mod_headers.c>\n  Header set X-Content-Type-Options \"nosniff\"\n  <FilesMatch \"\\.(avif|webp|jpe?g|png)$\">\n    Header set Cache-Control \"public, max-age=2592000\"\n  </FilesMatch>\n</IfModule>\n";
	$file = $dir . '/.htaccess';
	if ( ! is_file( $file ) || file_get_contents( $file ) !== $rules ) { // phpcs:ignore
		file_put_contents( $file, $rules ); // phpcs:ignore
	}
	foreach ( array( $dir, $dir . '/img' ) as $d ) {
		if ( is_dir( $d ) && ! is_file( $d . '/index.php' ) ) {
			file_put_contents( $d . '/index.php', "<?php\n// Silence is golden.\n" ); // phpcs:ignore
		}
	}
}

/**
 * Etiquetas de caché de las páginas de la web. El «Purgar todo» de LiteSpeed
 * Cache purga la etiqueta «{prefijo}_» que pone a cada página que cachea; las
 * páginas de este plugin no pasan por LiteSpeed Cache, así que se les pone a
 * mano (si no, «Purgar todo» no las borra y siguen en caché hasta 7 días).
 */
function etw_lscache_tags() {
	$tags = array( 'etw' );
	if ( defined( 'LSWCP_TAG_PREFIX' ) ) {
		$prefix = LSWCP_TAG_PREFIX . ( is_multisite() ? get_current_blog_id() : '' ) . '_';
		$tags[] = $prefix;
		$tags[] = $prefix . 'etw';
	}
	return implode( ',', $tags );
}

/**
 * Vacía la caché de LiteSpeed al publicar, ocultar o actualizar, a través de
 * LiteSpeed Cache (si se envía una cabecera X-LiteSpeed-Purge propia,
 * LiteSpeed Cache la reemplaza con la suya).
 */
function etw_purge_cache() {
	do_action( 'litespeed_purge_all' );
	do_action( 'litespeed_purge', 'etw' );
}

function etw_admin_init() {
	register_setting(
		'etw',
		ETW_OPTION,
		array(
			'type'              => 'boolean',
			'default'           => false,
			'sanitize_callback' => 'etw_sanitize_bool',
		)
	);
	if ( get_option( 'etw_version' ) !== ETW_VERSION ) {
		update_option( 'etw_version', ETW_VERSION, false );
		// Reglas de seguridad de la carpeta de imágenes al día con esta versión.
		if ( is_dir( etw_img_dir() ) ) {
			etw_img_htaccess( dirname( etw_img_dir() ) );
		}
		etw_purge_cache();
	}
}

function etw_sanitize_bool( $value ) {
	return ! empty( $value );
}

function etw_admin_menu() {
	add_options_page( 'Web El Tesoro', 'Web El Tesoro', 'manage_options', 'el-tesoro-web', 'etw_settings_page' );
}

function etw_action_links( $links ) {
	array_unshift( $links, '<a href="' . esc_url( admin_url( 'options-general.php?page=el-tesoro-web' ) ) . '">Ajustes</a>' );
	return $links;
}

function etw_settings_page() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$live    = etw_is_live();
	$total   = count( etw_img_manifest() );
	$pending = etw_img_pending();
	$msg     = isset( $_GET['etw_msg'] ) ? sanitize_key( $_GET['etw_msg'] ) : ''; // phpcs:ignore WordPress.Security.NonceVerification
	$msgs    = array(
		'ok'     => 'Paquete subido: ' . ( isset( $_GET['etw_n'] ) ? absint( $_GET['etw_n'] ) : 0 ) . ' imágenes guardadas.', // phpcs:ignore
		'nofile' => 'No llegó ningún archivo. Elija el ZIP de imágenes e inténtelo de nuevo.',
		'nozip'  => 'El servidor no tiene la extensión ZipArchive de PHP.',
		'badzip' => 'El archivo no es un ZIP válido.',
	);
	?>
	<div class="wrap">
		<h1>Web El Tesoro</h1>
		<?php if ( isset( $msgs[ $msg ] ) ) : ?>
			<div class="notice notice-<?php echo 'ok' === $msg ? 'success' : 'error'; ?>"><p><?php echo esc_html( $msgs[ $msg ] ); ?></p></div>
		<?php endif; ?>
		<p>
			Estado:
			<strong><?php echo $live ? 'publicada para todos los visitantes' : 'vista previa (solo administradores conectados)'; ?></strong>
		</p>
		<p id="etw-img-status">
			Imágenes:
			<strong><?php echo esc_html( ( $total - count( $pending ) ) . ' de ' . $total ); ?></strong>
			<?php echo $pending ? '— faltan ' . count( $pending ) . '. Suba los paquetes de imágenes.' : '— completas.'; ?>
		</p>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" enctype="multipart/form-data">
			<input type="hidden" name="action" value="etw_upload_img" />
			<?php wp_nonce_field( 'etw_upload_img' ); ?>
			<label>Paquete de imágenes (ZIP): <input type="file" name="etw_zip" id="etw-zip" accept=".zip,application/zip" /></label>
			<?php submit_button( 'Subir imágenes', 'secondary', 'etw-upload', false ); ?>
		</form>
		<hr />
		<p>
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>" target="_blank" rel="noopener">Ver la web</a>
		</p>
		<form method="post" action="options.php">
			<?php settings_fields( 'etw' ); ?>
			<label>
				<input type="checkbox" name="<?php echo esc_attr( ETW_OPTION ); ?>" value="1" <?php checked( $live ); ?> />
				Publicar la web nueva para todos los visitantes
			</label>
			<?php submit_button( 'Guardar' ); ?>
		</form>
		<p class="description">
			Versión <?php echo esc_html( ETW_VERSION ); ?>. El escritorio de WordPress, los usuarios y el correo no cambian.
			Al desactivar el plugin vuelve la web anterior.
		</p>
	</div>
	<?php
}
