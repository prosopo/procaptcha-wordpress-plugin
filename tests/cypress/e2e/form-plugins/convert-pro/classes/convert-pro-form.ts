import { FormTest, Role } from "@support/form-test";

/**
 * Convert Pro has no setting to leave a form out, so the page has no form without the captcha.
 *
 * The page needs an inline design ([cp_popup display="inline"] shortcode) and a modal pop-up design
 * that isn't opened automatically (the test opens it), each with a required email field,
 * a submit button and no mailer connected.
 * The inline design also has an HTML element with the placeholder,
 * <div class="prosopo-procaptcha-convert-pro">Procaptcha</div>, the modal doesn't.
 */
class ConvertProForm extends FormTest {
	// Whether the design places the widget with the placeholder, or leaves it to the plugin.
	protected isWidgetPlaced: boolean = true;

	protected defineSettings() {
		super.defineSettings();

		this.url = "/convert-pro/";
		// Without a mailer connected, Convert Pro answers admins with "You are not connected to any service".
		this.isAuthSupportedByVendor = false;
		this.selectors = {
			formWithCaptcha: ".cp-module-inline form.cpro-form",
			formWithoutCaptcha: "",
			successMessage: ".cp-field-html-data.cp-state-success",
			errorMessage: ".cp-error-tip-content",
			errorFieldMessage: "",
			captchaInput: "",
		};
		this.submitValues = {
			'input[name="param[email]"]': "test@example.com",
		};
		this.messages = {
			success: "",
			fail: "Please verify that you are human.",
		};
	}

	protected testFormWithCaptcha(role: string): void {
		super.testFormWithCaptcha(role);

		this.testWidgetPlacement();
		this.testWidgetIsResetAfterFailedSubmission();
	}

	protected testWidgetPlacement(): void {
		it("testWidgetPlacement", () => {
			this.visitTargetPage();

			cy.get(
				this.selectors.formWithCaptcha +
					" .prosopo-procaptcha-convert-pro .prosopo-procaptcha-wp-widget",
			).should(this.isWidgetPlaced ? "exist" : "not.exist");
			// The placeholder's text is replaced by the widget.
			cy.get(this.selectors.formWithCaptcha).should(
				"not.contain.text",
				"Procaptcha",
			);
			cy.get(
				this.selectors.formWithCaptcha + " .prosopo-procaptcha-wp-widget",
			)
				.should("have.length", 1)
				.should("be.visible");
		});
	}

	// A token can be verified only once, so the next attempt needs a new one.
	protected testWidgetIsResetAfterFailedSubmission(): void {
		it("testWidgetIsResetAfterFailedSubmission", () => {
			this.visitTargetPage();

			// The service script is loaded asynchronously.
			cy.window().its("procaptcha.reset").should("be.a", "function");

			cy.window().then((window) => {
				const procaptcha = window["procaptcha"];
				const reset = procaptcha.reset;

				window["resetWidgetIds"] = [];
				procaptcha.reset = (widgetId: string) => {
					window["resetWidgetIds"].push(widgetId);

					return reset(widgetId);
				};
			});

			this.checkServerSideValidation("test", Role.GUEST);

			cy.window().its("resetWidgetIds").should("have.length", 1);
		});
	}

	// The success message is shown from an attribute, so check the button state instead.
	protected checkSuccessfulSubmit(formSelector: string): void {
		cy.get(formSelector + " " + this.selectors.successMessage).should(
			"exist",
		);
		cy.get(formSelector + " " + this.selectors.errorMessage).should(
			"not.exist",
		);
	}
}

class ConvertProPopupForm extends ConvertProForm {
	protected isWidgetPlaced: boolean = false;

	protected defineSettings() {
		super.defineSettings();

		this.selectors.formWithCaptcha = ".cp-module-modal_popup form.cpro-form";
	}

	// The pop-up is hidden until triggered: the widget must work once it's shown.
	protected visitTargetPage(): void {
		super.visitTargetPage();

		cy.get(".cp-module-modal_popup")
			.invoke("attr", "data-class-id")
			.then((styleId) => {
				// Convert Pro listens on the document, jQuery events bubble up to it.
				cy.window()
					.its("jQuery")
					.then(($: JQueryStatic) =>
						$("body").trigger("cp-trigger-design", [styleId]),
					);
			});

		// The form itself has no size, as Convert Pro positions the fields.
		cy.get(this.selectors.formWithCaptcha + " [type=submit]").should(
			"be.visible",
		);
	}
}

export { ConvertProForm, ConvertProPopupForm };
