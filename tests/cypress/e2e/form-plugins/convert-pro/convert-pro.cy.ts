import { IntegrationTest } from "@support/integration-test";
import {
	ConvertProForm,
	ConvertProPopupForm,
} from "./classes/convert-pro-form";

// Convert Pro is a paid plugin that isn't in the test data yet (the plugin and the page described in ConvertProForm).
// Until it is, run with CYPRESS_CONVERT_PRO=1 against a site that has it.
if (Cypress.env("CONVERT_PRO")) {
	new IntegrationTest({
		targetPluginSlugs: ["convertpro"],
		forms: [new ConvertProForm(), new ConvertProPopupForm()],
	});
} else {
	describe.skip("Convert Pro: needs the plugin and its page in the test data", () => {
		it("skipped", () => {});
	});
}
