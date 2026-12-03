const SUBMIT_ACTIONS = ["cp_v2_notify_admin", "cp_v2_add_subscriber"];

/**
 * The same design can be shown more than once on a page (e.g. inline and as a pop-up).
 */
const getConvertProForms = (styleId: string): HTMLFormElement[] =>
	"" !== styleId
		? Array.from(
				document.querySelectorAll(
					`form.cpro-form input[name="style_id"][value="${CSS.escape(styleId)}"]`,
				),
			)
				.map((input) => input.closest("form"))
				.filter((form): form is HTMLFormElement => null !== form)
		: [];

const getCaptchaErrorMessage = (response: unknown): string => {
	const data =
		null !== response && "object" === typeof response && "data" in response
			? response.data
			: null;

	return null !== data &&
		"object" === typeof data &&
		"procaptcha_failed" in data &&
		true === data.procaptcha_failed &&
		"error" in data &&
		"string" === typeof data.error
		? data.error
		: "";
};

/**
 * Convert Pro shows its own "not connected with any mailer service" text for any error in the response,
 * so it's replaced with the captcha message from the response.
 */
const showConvertProCaptchaErrors = ($: JQueryStatic): void => {
	$(document).on("ajaxComplete", (_event, xhr, settings) => {
		if ("string" !== typeof settings?.data) {
			return;
		}

		const fields = new URLSearchParams(settings.data);
		const message = getCaptchaErrorMessage(xhr.responseJSON);

		if (
			false === SUBMIT_ACTIONS.includes(fields.get("action") || "") ||
			"" === message
		) {
			return;
		}

		getConvertProForms(fields.get("style_id") || "").forEach((form) =>
			form.querySelectorAll(".cp-error-tip-content").forEach((tip) => {
				const closeButton = tip.querySelector(".cp-tooltip-close");

				tip.textContent = message;

				if (null !== closeButton) {
					tip.append(closeButton);
				}
			}),
		);
	});
};

export { SUBMIT_ACTIONS, getConvertProForms, showConvertProCaptchaErrors };
