=== Prosopo Procaptcha ===
Contributors: 1prosopo
Tags: captcha, antispam, spam, gdpr, recaptcha
Requires at least: 5.5
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 1.26.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Free, GDPR-compliant CAPTCHA that stops spam bots on WordPress core forms and 22 form plugins, page builders and themes.

== Description ==

[Prosopo Procaptcha](https://prosopo.io/) is a GDPR-compliant CAPTCHA that stops bots submitting your forms. Most visitors see nothing to solve: Procaptcha only shows a challenge to visitors who look like bots.

Need protection beyond the captcha form? See [Prosopo Protect](https://prosopo.io/products/protect/) for site-wide bot protection.

== Key Features of Procaptcha ==

* **Private & GDPR Friendly** - No cookies and no tracking.
* **Invisible by default** - Most visitors see nothing to solve. Visitors who look like bots get a Proof of Work, image or jigsaw puzzle challenge. On paid plans you can pick a single challenge type in the Prosopo portal.
* **Drop-in replacement** - Replaces reCAPTCHA and hCaptcha, and takes a few minutes to set up.
* **Free tier** - 10,000 requests a month free. See [pricing](https://prosopo.io/pricing/) for higher limits.
* **Honeypot and abusive networks** - A hidden honeypot trap and blocking of known abusive networks are included on the free plan.
* **Statistics** - See your monthly captcha counts and traffic without leaving WordPress.
* **Matches your site** - Choose the widget's colours, square or rounded corners and font, and preview them live before you save.

== Why Use Procaptcha in WordPress? ==

* **Official WordPress Plugin** - Built and maintained by Prosopo.
* **Multiple Built-In Integrations** - Protects the WordPress core forms and 22 form plugins, page builders and themes. The full list is below.
* **Multilingual** - Translated into German (DE), Spanish (ES), French (FR), Italian (IT), and Portuguese (PT).
* **Documentation** - [Plugin documentation](https://docs.prosopo.io/en/wordpress-plugin/) is available to help you get the most out of the plugin.

== Getting Started ==

1. [Sign up for a free Prosopo account](https://prosopo.io/register/) and copy your Site Key and Secret Key from the Prosopo portal.
2. In WordPress, go to Settings -> Procaptcha and paste both keys.
3. Turn on protection for the forms you want, using the steps for each plugin below.

== Third-Party Service Notice ==

For proper functionality, the plugin loads the [Prosopo Procaptcha](https://prosopo.io/) JavaScript on your chosen forms to display the CAPTCHA on the client side.

Upon form submission, the plugin communicates with the [Prosopo Procaptcha](https://prosopo.io/) API server-side to verify the CAPTCHA response.

The plugin's settings and statistics pages request your account details and usage figures from the [Prosopo Procaptcha](https://prosopo.io/) API (`api.prosopo.io`), using the keys you entered.

Please review the [Prosopo Privacy Policy](https://prosopo.io/privacy-policy/) and [Terms and Conditions](https://prosopo.io/terms-and-conditions/) to fully understand data handling practices.

== Supported forms ==

**Form Plugins**:

1. [Contact Form 7](https://docs.prosopo.io/en/wordpress-plugin/contact-form-7/) - Add the `[prosopo_procaptcha]` field to your form.
2. [Everest Forms](https://docs.prosopo.io/en/wordpress-plugin/everest-forms/) - Add the `Prosopo Procaptcha` field to your form (the `Advanced Fields` group).
3. [Fluent Forms](https://docs.prosopo.io/en/wordpress-plugin/fluent-forms/) - Add the `Prosopo Procaptcha` field to your form (the `Advanced Fields` group).
4. [Formidable Forms](https://docs.prosopo.io/en/wordpress-plugin/formidable/) - Add the `Prosopo Procaptcha` field to your form.
5. [Gravity Forms](https://docs.prosopo.io/en/wordpress-plugin/gravity-forms/) - Add the `Prosopo Procaptcha` field to your form (the `Advanced Fields` group).
6. [Ninja Forms](https://docs.prosopo.io/en/wordpress-plugin/ninja-forms/) - Add the `Prosopo Procaptcha` field to your form (the `Miscellaneous` group).
7. [JetFormBuilder](https://jetformbuilder.com/) - Open the form settings and pick `Prosopo Procaptcha` as the `Captcha Provider`.
8. [User Registration](https://docs.prosopo.io/en/wordpress-plugin/user-registration/) - Add the `Prosopo Procaptcha` field to your form (the `Extra Fields` group).
9. [WP Forms](https://docs.prosopo.io/en/wordpress-plugin/wpforms/) - Add the `Prosopo Procaptcha` field to your form (the `Standard Fields` group).

**WordPress Core Forms**:

1. Login
2. Registration
3. Lost Password
4. Comments
5. Post/Page password protection

Visit the plugin settings to enable protection for these forms.

**Account Plugins**:

The Procaptcha plugin is officially compatible with the following plugins, that extend the WordPress account features:

Security:
1. [All-In-One Security](https://wordpress.org/plugins/all-in-one-wp-security-and-firewall/) (Hide backend feature)
2. [LWS Hide Login](https://wordpress.org/plugins/lws-hide-login/) (Hide backend feature)
3. [Login With Ajax](https://wordpress.org/plugins/login-with-ajax/) (AJAXify Login Forms feature)
4. [Security Optimizer](https://wordpress.org/plugins/sg-security/) (Hide backend feature)
5. [Solid Security](https://wordpress.org/plugins/better-wp-security/) (Hide backend feature)
6. [WPS Hide Login](https://wordpress.org/plugins/wps-hide-login/)

Branding:
1. [Branda White Labeling](https://wordpress.org/plugins/branda-white-labeling/)
2. [Custom Login](https://wordpress.org/plugins/custom-login/)
3. [Login Customizer](https://wordpress.org/plugins/login-customizer/)
4. [Login Designer](https://wordpress.org/plugins/login-designer/)
5. [Login Page Customizer by Colorlib](https://wordpress.org/plugins/colorlib-login-customizer/)
6. [Loginpress](https://wordpress.org/plugins/loginpress/)
7. [Theme My Login](https://wordpress.org/plugins/theme-my-login/)
8. [Ultimate Dashboard](https://wordpress.org/plugins/ultimate-dashboard/)
9. [White label](https://wordpress.org/plugins/white-label/)
10. [YITH Custom Login](https://wordpress.org/plugins/yith-custom-login/)

Account-related:
1. [Simple Membership](https://wordpress.org/plugins/simple-membership/)
2. [User Registration](https://wordpress.org/plugins/user-registration/)
3. [Memberpress](https://memberpress.com/) - Login, Reset password: via Procaptcha plugin settings -> Core forms. Membership register - via on-membership settings
4. [LearnDash LMS](https://www.learndash.com/) - Registration form: enabled automatically. Login, Reset password: via Procaptcha plugin settings -> Core forms

Themes:
1. [Blocksy](https://creativethemes.com/blocksy/) - Account modal (Login, Register, Lost password): via Procaptcha plugin settings -> Core forms
2. [Astra](https://wpastra.com/) and [Zakra](https://zakratheme.com/) - Account forms: via Procaptcha plugin settings -> Core forms

While only the items above are tested, overall, the Procaptcha plugin supports all the plugins and themes with custom account forms that use the native WordPress account hooks.

**Other Integrations**:

1. [BBPress](https://docs.prosopo.io/en/wordpress-plugin/bbpress/) -  Account forms from [the shortcodes](https://codex.bbpress.org/features/shortcodes/); Forum forms: Open the target forum settings to enable topic and reply forms protection.
2. [Elementor Pro](https://docs.prosopo.io/en/wordpress-plugin/elementor-pro/) - Form widgets: use the `Prosopo Procaptcha` field. Login widgets: use the `Prosopo Procaptcha` checkbox in the `Form Fields` tab (Login must be enabled in the Procaptcha plugin settings->Core forms).
3. [JetPack](https://wordpress.org/plugins/jetpack/) (Forms) - Gutenberg form block: Add the Group block with the `prosopo_procaptcha` shortcode inside the target form block.
4. [WooCommerce](https://docs.prosopo.io/en/wordpress-plugin/woocommerce/) - My Account forms; Classic Checkout, Blocks Checkout, Order Tracking forms: enable protection in the `WooCommerce` tab of the plugin settings.
5. [Spectra](https://docs.prosopo.io/en/wordpress-plugin/spectra/) - Form block: add hidden input with the `prosopo_procaptcha` name
6. [Beaver Builder](https://wordpress.org/plugins/beaver-builder-lite-version/) - Contact, Subscribe forms: enabled protection in the target form settings; Login form: Procaptcha plugin settings->Core forms.
7. [Divi](https://www.elegantthemes.com/gallery/divi/) - Contact Form module: enable the built-in `Use Basic Captcha` option of the target module, and Procaptcha replaces the Divi arithmetic captcha; Login module: Procaptcha plugin settings->Core forms.
8. [Bricks](https://bricksbuilder.io/) (2.0+) - Form element: add a `Hidden` field with the `prosopo_procaptcha` label.
9. [Blocksy](https://creativethemes.com/blocksy/) - Newsletter subscribe block and shortcode: enabled automatically.
10. [Convert Pro](https://docs.prosopo.io/en/wordpress-plugin/convert-pro/) - Forms in all designs (inline, pop-up, slide-in and the rest): enabled automatically. To place the captcha within a design, add an HTML element with `<div class="prosopo-procaptcha-convert-pro">Procaptcha</div>`; otherwise it's shown next to the design.

**Built-In Integrations**:

Some of the plugins have Procaptcha support in its core, so you don't need this plugin to use Procaptcha with them:

1. [Mailchimp for WordPress](https://wordpress.org/plugins/mailchimp-for-wp/)
2. [Site reviews](https://wordpress.org/plugins/site-reviews/)

More integrations coming soon!

== Screenshots ==

1. Add your keys, and match the widget to your site with your own colours, corners and font, previewed live.
2. Turn on protection for the WordPress login, registration, password and comment forms.
3. See which of your form plugins Procaptcha protects.
4. See bots stopped, requests per day and a setup check without leaving WordPress.

== Frequently Asked Questions ==

= Where is the plugin Docs?   =

You can access the plugin documentation in the official [Prosopo Procaptcha documentation](https://docs.prosopo.io/en/wordpress-plugin/).

= My form plugin is missing. Can you add it? =

Please start a thread in the [support forum](https://wordpress.org/support/plugin/prosopo-procaptcha/). We'll review your request and consider adding support for your form plugin.

= The plugin is not available in my language. Can you translate it? =

Please start a thread in the [support forum](https://wordpress.org/support/plugin/prosopo-procaptcha/). We'll review your request and consider adding support for your language.

= Can I contribute? =

Absolutely! The plugin has a [public GitHub repository](https://github.com/prosopo/procaptcha-wordpress-plugin), and we would be excited to have your contribution 🤝

== Changelog ==

= 1.26.0 (2026-12-03) =
* Feature: [Convert Pro](https://www.convertpro.net/) integration - the forms in all Convert Pro designs (inline, pop-up, slide-in and the rest) are protected automatically, and submissions are verified before Convert Pro handles them, with or without a mailer connected through the Convert Pro Addon
* Feature: to place the captcha within a Convert Pro design, add an HTML element in the Convert Pro editor with `<div class="prosopo-procaptcha-convert-pro">Procaptcha</div>`, and size and position it like any other field. Designs without it show the captcha next to the design: below inline forms, and beside pop-ups and slide-ins

= 1.25.0 (2026-11-26) =
* Feature: match the widget to your site from the General tab - choose its colours (primary, surface, dialog background, text, secondary text, border and error), square or rounded corners, and font. Setting only the primary colour is usually enough, as the widget works out the other shades from it
* Feature: colours are picked with a colour picker, and the preview widget updates as you change them, before you save
* Feature: the General settings are grouped into Connection, Behavior and Appearance cards laid out across the width of the page, with the preview next to the Appearance card
* Feature: the Save button sits in the tab bar and stays in view while you scroll, with a notice when you have unsaved changes

= 1.24.1 (2026-10-29) =
* Fix: the "Visitor IP matching" setting explains that it only has an effect when IP validation is turned on for the site key in the Prosopo portal (Professional plan and above), and its first option is now just "Off"

= 1.24.0 (2026-10-29) =
* Fix: the visitor's IP address is no longer sent for verification by default. Version 1.23.0 sent the server's REMOTE_ADDR, which on sites behind Cloudflare or another proxy is the proxy's address; on sites with IP validation turned on in the Prosopo portal (Professional plan and above) that could reject real visitors. Sending the IP is now the "Visitor IP matching" setting on the General tab, off by default, with a choice of where the IP comes from: Cloudflare, another proxy (X-Forwarded-For) or a direct connection. The `prosopo/procaptcha/visitor_ip` filter now receives the IP from that setting (empty when off) and REMOTE_ADDR
* Fix: forms that submit without reloading the page get a fresh captcha after each submission, as a solved captcha can be verified only once. Previously, resubmitting after another field failed validation was rejected. Covers Contact Form 7, WPForms, Fluent Forms, Formidable Forms, Ninja Forms, Elementor Pro, Everest Forms, JetFormBuilder, User Registration, Beaver Builder, WooCommerce checkout and the Blocksy newsletter form
* Fix: User Registration login forms with the "AJAX login" option on now send the captcha token, so logins are no longer rejected
* Fix: Spectra forms send their own captcha token when a page has several Spectra forms, or a Spectra hidden field before the captcha
* Fix: a widget error, such as a failed background request to Prosopo, no longer clears a token the visitor already has from JavaScript-driven forms
* Feature: public JavaScript events - `prosopo-procaptcha:filled` (with the token) and `prosopo-procaptcha:cleared` are dispatched on the widget, and dispatching `prosopo-procaptcha:reset` on a form resets its captcha
* Feature: failed verifications are written to the debug log when WP_DEBUG is on, with the API's status and reason, and the new `prosopo/procaptcha/verification_result` action receives every verification response, including the score

= 1.23.0 (2026-10-29) =
* Fix: when a solved captcha expires, errors or is reset, the token is now cleared from Ninja Forms, WooCommerce block checkout, Beaver Builder and other JavaScript-driven forms, so visitors are asked to solve it again instead of seeing a failed submission
* Fix: pages with several captchas keep each widget's token in its own form after a reset
* Feature: the visitor's IP address is sent with the verification request, improving bot detection. Sites behind a proxy can supply the real IP with the new `prosopo/procaptcha/visitor_ip` filter
* Fix: a `callback` set through the `prosopo/procaptcha/captcha_attributes` filter now runs; previously the plugin's own callback replaced it

= 1.22.0 (2026-10-27) =
* Feature: settings pages restyled in Prosopo's colours
* Feature: a "Get your free site key" panel when no keys are set, and a summary of what the free plan protects against
* Feature: widget language setting - match the site's language (default) or the visitor's browser
* Feature: statistics show jigsaw puzzle, icon-order and audio challenges, and the site key's challenge type
* Feature: statistics dashboard - bots stopped this month, the share of visitors with nothing to solve, requests per day with a month-end forecast, and a setup check that warns when solved captchas aren't being verified by your server
* Feature: traffic analytics link shown on every plan, Free included
* Fix: removed the "Type" setting, which had no effect - the challenge type is set per site key in the Prosopo portal
* Fix: upgrade banner lists what the Professional plan actually adds, and offers the 30-day free trial
* Maintenance: German, Spanish, French, Italian and Portuguese translations completed for every string
* Maintenance: tested with WordPress 7.1

= 1.21.1 (2026-10-23) =
* Maintenance: links from the settings and statistics pages to prosopo.io and the Prosopo portal now carry UTM parameters

= 1.21.0 (2026-09-01) =
* Feature: [JetFormBuilder](https://jetformbuilder.com/) integration - Procaptcha is selectable as a form's Captcha Provider
* Feature: [LearnDash LMS](https://www.learndash.com/) integration - registration, login and password recovery forms
* Feature: [Divi](https://www.elegantthemes.com/gallery/divi/) integration - Contact Form and Login modules
* Feature: [Bricks](https://bricksbuilder.io/) integration - form element
* Feature: [Blocksy](https://creativethemes.com/blocksy/) integration - newsletter subscribe form
* Maintenance: documented that the Blocksy, Astra and Zakra account forms are covered by the WordPress Core Forms integration

= 1.20.6 (2026-08-31) =
* Maintenance: simplify the statistics page to the monthly captcha counts and the traffic chart

= 1.20.5 (2026-08-31) =
* Feature: show the frictionless score ladder's image challenge threshold on the statistics page

= 1.20.4 (2026-08-10) =
* Fix: fatal error on load when using Gravity Forms 3.0.2+ (get_field_label signature mismatch)

= 1.20.3 (2026-01-20) =
* Maintenance: compatibility with the latest Procaptcha statistics API

= 1.20.2 (2025-11-11) =
* Feature: new "Active Integrations" admin page
* Maintenance: compatibility with the latest JetPack version

= 1.20.1 (2025-08-21) =
Enhancement: compatibility with the latest WPForms version

= 1.20.0 (2025-06-03) =
Fix: Procaptcha option in the Beaver builder modules

= 1.19.0 (2025-05-28) =
- [Memberpress](https://memberpress.com/) forms integration

= 1.18.0 (2025-04-24) =
- Feature: Beaver builder integration

= 1.17.0 (2025-04-16) =
- Enhancement - WPForms Stripe addon integration
- Maintenance - Compatibility with WordPress 6.8

= 1.16.0 (2025-04-10) =
- Fix - plugin deactivation-related bug
- Enhancement - WooCommerce 9.8 block checkout integration

= 1.15.0 (2025-03-18) =
- Settings page enhancements

= 1.14.0 (2025-03-13) =
- Readme update

= 1.13.0 (2025-03-11) =
- Added support for [Spectra](https://wordpress.org/plugins/ultimate-addons-for-gutenberg/)

= 1.12.0 (2025-03-06) =
- Updated Statistics page to use the new API

= 1.11.0 (2025-02-18) =
- Updated JetPack integration to support the latest JetPack form changes

= 1.10.0 (2025-01-16) =
- Added support for [Simple Membership](https://wordpress.org/plugins/simple-membership/) register, login and reset password forms

= 1.9.0 (2024-12-10) =
- Removed the local Shadow DOM from the widget (in favor of the global one)
- Added support for [Elementor Forms and Login widgets](https://elementor.com/)

= 1.8.1 (2024-12-02) =
- Introduced Statistics page

= 1.8.0 (2024-11-25) =
- Improved the settings page
- Added support for [WooCommerce](https://wordpress.org/plugins/woocommerce/)

= 1.7.0 (2024-11-13) =
- Added support for [User Registration](https://wordpress.org/plugins/user-registration/) plugin

= 1.6.0 (2024-11-11) =
- Added support for [Everest Forms](https://wordpress.org/plugins/everest-forms/)

= 1.5.0 (2024-11-07) =
- Added support for [Jetpack](https://wordpress.org/plugins/jetpack/) (forms)

= 1.4.0 (2024-11-06) =
- Wrapped widget into WebComponent with Shadow DOM to prevent style conflicts
- Added 'require from authorized' UI setting
- Added support for [WPForms](https://wordpress.org/plugins/wpforms-lite/)

= 1.3.0 (2024-10-30) =
- Added support for [bbPress](https://wordpress.org/plugins/bbpress/)
- Added support for [Gravity Forms](https://www.gravityforms.com/)

= 1.2.0 (2024-10-24) =
- Added support for [Formidable Forms](https://wordpress.org/plugins/formidable/)

= 1.1.0 (2024-10-22) =
- Added support for [Ninja Forms](https://wordpress.org/plugins/ninja-forms/)
- Added support for [Fluent Forms](https://wordpress.org/plugins/fluentform/)

= 1.0.1 (2024-10-16) =
- Screenshots and readme updates

= 1.0.0 (2024-10-16) =
- Initial release
