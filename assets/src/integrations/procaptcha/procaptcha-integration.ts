import { createIntegrationConnector } from "#integration/connector/integrationConnectorFactory.js";
import type { Integration } from "#integration/integration.js";
import type Logger from "../../utils/logger/logger.js";
import FormIntegrationComponent from "#integrations/procaptcha/formIntegrationComponent.js";
import WidgetIntegrationComponent from "#integrations/procaptcha/widgetIntegrationComponent.js";
import { resetWidgetsAfterAjaxSubmissions } from "#integrations/procaptcha/ajaxFormsReset.js";
import { addTokenToUserRegistrationAjaxLogin } from "#integrations/plugins/user-registration/userRegistrationAjaxLogin.js";
import { showConvertProCaptchaErrors } from "#integrations/plugins/convert-pro/convertProForms.js";

const integrationConnector = createIntegrationConnector();

const formIntegration: Integration = {
	name: "form",
	createWebComponent: (componentLogger: Logger) => {
		return new FormIntegrationComponent(componentLogger);
	},
	getWebComponentSettings: () => {
		return {
			name: "prosopo-procaptcha-wp-form",
			processIfReconnected: false,
			waitWindowLoadedInsteadOfDomLoaded: false,
		};
	},
};

const widgetIntegration: Integration = {
	name: "widget",
	createWebComponent: (componentLogger: Logger) => {
		return new WidgetIntegrationComponent(componentLogger);
	},
	getWebComponentSettings: () => {
		return {
			name: "prosopo-procaptcha-wp-widget",
			processIfReconnected: false,
			// wait, case we need to make sure window.procaptcha is available.
			waitWindowLoadedInsteadOfDomLoaded: true,
		};
	},
};

integrationConnector.connectIntegration(formIntegration);
integrationConnector.connectIntegration(widgetIntegration);

resetWidgetsAfterAjaxSubmissions();

if ("function" === typeof window.jQuery) {
	addTokenToUserRegistrationAjaxLogin(window.jQuery);
	showConvertProCaptchaErrors(window.jQuery);
}
