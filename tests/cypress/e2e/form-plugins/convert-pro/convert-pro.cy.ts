import { IntegrationTest } from "@support/integration-test";
import {
	ConvertProForm,
	ConvertProPopupForm,
} from "./classes/convert-pro-form";

new IntegrationTest({
	targetPluginSlugs: ["convertpro"],
	forms: [new ConvertProForm(), new ConvertProPopupForm()],
});
