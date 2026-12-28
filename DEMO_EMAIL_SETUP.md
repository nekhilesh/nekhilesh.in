# Demo request email setup

The portfolio is hosted as a static GitHub Pages site. Its Chatwoot demo form uses EmailJS's browser send API; Zoho SMTP credentials must only be entered in the EmailJS dashboard and must never be added to this repository.

1. In EmailJS, add an email service connected to the Zoho mailbox that will send demo notifications. Use Zoho's current SMTP host and port for the mailbox's region. If the Zoho account uses multi-factor authentication, use an app-specific password when Zoho requires one. Confirm SMTP access is available on the mailbox's plan.
2. Create an EmailJS template with the **recipient fixed to `contact@nekhilesh.in`** in the template settings. Do not make the recipient a user-editable template variable. Set the reply-to address to `{{reply_to}}`.
3. Use these template variables in the subject/body as desired: `{{project_name}}`, `{{from_name}}`, `{{reply_to}}`, `{{company}}`, `{{preferred_datetime}}`, `{{time_zone}}`, and `{{message}}`.
4. Copy the EmailJS public key, service ID, and template ID into `js/email-config.js` as `publicKey`, `serviceId`, and `templateId`. These are browser-facing identifiers; never put the Zoho SMTP password or any private credential in the site.
5. Restrict the EmailJS service to the portfolio's production domain, then submit a test request and verify it arrives at `contact@nekhilesh.in`.

Until those three EmailJS identifiers are configured, the form explains that email delivery is not set up and points the requester to email the contact address directly. The form only shows success after EmailJS returns a successful response.
