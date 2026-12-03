<?php

declare( strict_types=1 );

namespace Io\Prosopo\Procaptcha\Integrations\Plugins\Convert_Pro;

defined( 'ABSPATH' ) || exit;

use Io\Prosopo\Procaptcha\Integration\Widget\Widget_Integration_Base;
use Io\Prosopo\Procaptcha\Utils\Screen_Detector\Screen_Detector;
use Io\Prosopo\Procaptcha\Widget\Widget_Settings;

/**
 * Convert Pro designs with form fields: inline, pop-up, slide-in and the rest.
 *
 * Every design is printed with the page (pop-ups in the footer, hidden until shown)
 * by the 'cp_popup' shortcode, and submitted with the serialized form,
 * so the widget's own input reaches the server as is.
 */
final class Convert_Pro_Form extends Widget_Integration_Base {
	/**
	 * 'cp_v2_notify_admin' is used when the design has no mailer connected,
	 * 'cp_v2_add_subscriber' (from the Convert Pro Addon) when it has one.
	 */
	const AJAX_ACTIONS = array( 'cp_v2_notify_admin', 'cp_v2_add_subscriber' );
	// Printed only when the design has form fields.
	const FORM_TAG   = '<form class="cpro-form"';
	const SHORTCODE  = 'cp_popup';
	const STEP_START = '<div class="cp-popup-content ';
	const STEP_END   = '</div><!-- .cp-popup-content -->';
	// Added in the Convert Pro editor with the HTML element, to place the widget within the design.
	const PLACEHOLDER_CLASS = 'prosopo-procaptcha-convert-pro';

	public function set_hooks( Screen_Detector $screen_detector ): void {
		// The shortcode prints the design HTML that Convert Pro saves with the design, so it's the only place to change it.
		add_filter( 'do_shortcode_tag', array( $this, 'integrate_widget_into_shortcode' ), 10, 2 );

		foreach ( self::AJAX_ACTIONS as $ajax_action ) {
			// With the low priority to be processed before the primary handler.
			add_action( 'wp_ajax_' . $ajax_action, array( $this, 'verify_form_submission' ), -999 );
			add_action( 'wp_ajax_nopriv_' . $ajax_action, array( $this, 'verify_form_submission' ), -999 );
		}
	}

	/**
	 * @param mixed $shortcode_content
	 *
	 * @return mixed
	 */
	public function integrate_widget_into_shortcode( $shortcode_content, string $shortcode_name ) {
		if ( ! is_string( $shortcode_content ) ||
			self::SHORTCODE !== $shortcode_name ||
			! $this->widget->is_protection_enabled() ) {
			return $shortcode_content;
		}

		return $this->add_widget_field( $shortcode_content );
	}

	public function verify_form_submission(): void {
		$widget = $this->widget;

		if ( ! $widget->is_protection_enabled() ||
			$widget->is_verification_token_valid() ) {
			return;
		}

		// Convert Pro shows a generic "not connected with any mailer service" text for any error,
		// so the flag lets our script replace it with the message.
		wp_send_json_error(
			array(
				'error'             => $widget->get_validation_error_message(),
				'procaptcha_failed' => true,
				'style_slug'        => '',
			)
		);
	}

	protected function add_widget_field( string $design_content ): string {
		$form_start = strpos( $design_content, self::FORM_TAG );
		$form_end   = false !== $form_start ?
			strpos( $design_content, '</form>', $form_start ) :
			false;
		$step       = $this->get_submit_step( $design_content );

		if ( false === $form_start ||
			false === $form_end ||
			null === $step ) {
			return $design_content;
		}

		$step_classes = $step['classes'];
		$placeholder  = $this->get_placeholder_content( $design_content, $form_start, $form_end );
		// Length of the content replaced by the widget: only the placeholder's text.
		$replaced_length = 0;

		if ( null !== $placeholder ) {
			// Placed in the editor: sized and positioned like the other fields of the design.
			// The HTML element's text alignment and line height apply to its content, so they're reset for the widget.
			$widget_position = $placeholder['start'];
			$replaced_length = $placeholder['length'];
			$widget_style    = 'line-height:normal;text-align:left;';
		} elseif ( 1 === preg_match( '/\bcp-(inline|before_after|widget)\b/', $step_classes ) ) {
			// Inline designs are in the page flow: after the steps, the widget moves the page content down.
			$widget_position = $form_end;
			$widget_style    = 'padding:10px 0;';
		} else {
			// Pop-ups and the rest are positioned over the page, so the widget is put next to the step:
			// above it when it's at the bottom of the screen, below otherwise.
			$widget_position = $step['end'];
			$widget_style    = false !== strpos( $step_classes, 'bottom' ) ?
				'position:absolute;left:0;bottom:100%;padding:0 0 10px;' :
				'position:absolute;left:0;top:100%;padding:10px 0 0;';
		}

		$widget_field = $this->widget->print_form_field(
			array(
				Widget_Settings::ELEMENT_ATTRIBUTES => array(
					// The pop-up wrapper ignores clicks, to let them reach the page around the pop-up.
					'style' => 'pointer-events:auto;' . $widget_style,
				),
				Widget_Settings::IS_RETURN_ONLY     => true,
			)
		);

		return substr_replace( $design_content, $widget_field, $widget_position, $replaced_length );
	}

	/**
	 * The placeholder's content: its text (like 'Procaptcha', to see it in the editor) is replaced by the widget,
	 * any other content is kept after it.
	 *
	 * @return array{start: int, length: int}|null
	 */
	protected function get_placeholder_content( string $design_content, int $form_start, int $form_end ): ?array {
		$form_content = substr( $design_content, $form_start, $form_end - $form_start );
		$regex        = sprintf(
			'/<div\b[^>]*\bclass=(["\'])[^"\']*\b%s\b[^"\']*\1[^>]*>([^<]*)/i',
			preg_quote( self::PLACEHOLDER_CLASS, '/' )
		);

		if ( 1 !== preg_match( $regex, $form_content, $matches, PREG_OFFSET_CAPTURE ) ) {
			return null;
		}

		return array(
			'length' => strlen( $matches[2][0] ),
			'start'  => $form_start + $matches[2][1],
		);
	}

	/**
	 * The first step with a submit button, or the last step.
	 *
	 * @return array{classes: string, end: int}|null
	 */
	protected function get_submit_step( string $design_content ): ?array {
		$step_start = 0;
		$step       = null;

		while ( true ) {
			$step_start = strpos( $design_content, self::STEP_START, $step_start );
			$step_end   = false !== $step_start ?
				strpos( $design_content, self::STEP_END, $step_start ) :
				false;

			if ( false === $step_start ||
				false === $step_end ) {
				break;
			}

			$step_content = substr( $design_content, $step_start, $step_end - $step_start );
			$classes_end  = strpos( $step_content, '"', strlen( self::STEP_START ) );

			$step = array(
				'classes' => substr( $step_content, 0, false !== $classes_end ? $classes_end : 0 ),
				'end'     => $step_end,
			);

			if ( false !== strpos( $step_content, 'type="submit"' ) ) {
				break;
			}

			$step_start = $step_end;
		}

		return $step;
	}
}
