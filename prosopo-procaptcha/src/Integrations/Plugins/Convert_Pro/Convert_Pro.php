<?php

declare( strict_types=1 );

namespace Io\Prosopo\Procaptcha\Integrations\Plugins\Convert_Pro;

defined( 'ABSPATH' ) || exit;

use Io\Prosopo\Procaptcha\Integration\Module\About_Module_Integration;
use Io\Prosopo\Procaptcha\Integration\Plugin\Plugin_Integration_Base;

final class Convert_Pro extends Plugin_Integration_Base {
	public function get_about_integration(): About_Module_Integration {
		$about = new About_Module_Integration();

		$about->name     = 'Convert Pro';
		$about->docs_url = self::get_docs_url( 'convert-pro' );

		return $about;
	}

	public function is_active(): bool {
		return class_exists( 'Cp_V2_Loader' );
	}

	protected function get_hookable_integrations(): array {
		return array(
			new Convert_Pro_Form( $this->widget ),
		);
	}
}
