const projects = {
  chatwoot: {
    title: "Chatwoot - Self-Hosted Customer Support",
    category: "Open source · Self-hosted · Omnichannel",
    summary: "Bring customer conversations from chat, email, and social channels into one self-hosted support workspace—with optional WhatsApp growth tools.",
    description: "Chatwoot is an open-source customer support platform that brings customer conversations into a shared team inbox. This project covers planning, deploying, securing, and configuring a self-hosted Chatwoot instance, with optional enhancements from the independently maintained chatwoot-power-tools project.",
    video: "videos/Welcome_to_Chatwoot_Open_Source_Tour.mp4",
    source: "https://github.com/chatwoot/chatwoot",
    features: [
      "Shared omnichannel inbox for website live chat, email, WhatsApp, Facebook, Instagram, Telegram, SMS, and other supported channels",
      "Website chat widget, customer contact profiles, conversation history, labels, custom attributes, and pre-chat forms",
      "Team collaboration with private notes, mentions, teams, custom views, and agent assignment",
      "Support workflows with canned replies, business hours, auto-responders, automation rules, and agent capacity management",
      "Help Center portal for publishing self-service articles, FAQs, and guides",
      "Conversation, agent, inbox, team, label, and CSAT reports with downloadable insights",
      "Integrations and extensions such as Slack, Shopify, Dialogflow, webhooks, and APIs"
    ],
    powerTools: [
      "Smart CSV and Excel contact import with column mapping, duplicate checks, custom attributes, and import summaries",
      "WhatsApp template-message sequences with configurable steps and scheduled follow-ups",
      "Visual conversation-flow builder with triggers, messages, questions, branching conditions, delays, actions, webhooks, and agent handoff",
      "WhatsApp Template Studio for building templates and tracking approval status",
      "Campaign delivery analytics with delivery funnels and per-recipient outcomes",
      "WhatsApp compliance helpers including consent tracking, opt-out detection, and quality guardrails"
    ],
    powerToolsNote: "Power Tools is a separate open-source add-on, not a built-in Chatwoot feature. Its README currently specifies self-hosted Chatwoot 4.17.1+ on Linux with Docker Compose v2; WhatsApp features also depend on a configured WhatsApp Cloud API account and Meta-approved templates.",
    deliverables: [
      "Deployment plan and self-hosted Chatwoot installation on your Linux server",
      "Domain, HTTPS, environment settings, backups, and baseline operational checks",
      "Workspace, users, teams, roles, inboxes, and routing configuration",
      "Website chat widget setup and agreed channel integrations",
      "Conversation automations, labels, canned replies, and custom contact fields",
      "Help Center setup, reporting walkthrough, and admin handover documentation",
      "Optional chatwoot-power-tools installation and agreed module configuration"
    ],
    technologies: ["Chatwoot", "Docker Compose", "PostgreSQL", "Redis", "Nginx", "WhatsApp Cloud API"]
  },
  "commissions-dashboard": {
    title: "Commissions Dashboard",
    category: "Enterprise · Cloud native",
    summary: "A sample analytics dashboard for commission operations across teams and regions.",
    description: "This sample project presents a cloud-native workflow for importing commission data, processing it in scheduled pipelines, and giving authorized users a clear view of payment status and operational metrics.",
    deliverables: [
      "Role-aware dashboard for commission status and summaries",
      "Data ingestion and validation pipeline",
      "Secure API and relational data model",
      "Cloud deployment, monitoring, and automated tests"
    ],
    technologies: ["Python", "React", "Google Cloud", "Cloud SQL", "OAuth2"]
  },
  "identity-service": {
    title: "Identity & Access Service",
    category: "Security · API",
    summary: "A sample identity integration demonstrating standards-based sign-in and access control.",
    description: "This sample project shows an API protected by modern identity standards, with a clear separation between authentication, authorization, and application resources.",
    deliverables: [
      "OIDC sign-in integration and JWT validation",
      "Role and permission checks for protected API routes",
      "API documentation and integration examples",
      "Security-focused tests and deployment configuration"
    ],
    technologies: ["Node.js", "TypeScript", "OIDC", "JWT", "Docker"]
  }
};

const params = new URLSearchParams(window.location.search);
const project = projects[params.get("id")];

function appendListItems(target, items) {
  items.forEach((item) => {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    target.append(listItem);
  });
}

function appendTags(target, items) {
  items.forEach((item) => {
    const tag = document.createElement("span");
    tag.className = "technology-tag";
    tag.textContent = item;
    target.append(tag);
  });
}

if (project) {
  document.title = `${project.title} | Nekhilesh Kumar Bansod`;
  document.querySelector("#project-category").textContent = project.category;
  document.querySelector("#project-title").textContent = project.title;
  document.querySelector("#project-summary").textContent = project.summary;
  document.querySelector("#project-description").textContent = project.description;
  const projectVideo = document.querySelector("#project-video");
  if (project.video) {
    projectVideo.src = project.video;
  } else {
    document.querySelector(".video-banner").hidden = true;
  }

  const deliverables = document.querySelector("#project-deliverables");
  appendListItems(deliverables, project.deliverables);
  appendTags(document.querySelector("#project-technologies"), project.technologies);

  if (project.features) {
    document.querySelector("#project-features-section").hidden = false;
    appendListItems(document.querySelector("#project-features"), project.features);
  }

  if (project.powerTools) {
    document.querySelector("#power-tools-section").hidden = false;
    appendListItems(document.querySelector("#power-tools-features"), project.powerTools);
    document.querySelector("#power-tools-note").textContent = project.powerToolsNote;
  }

  if (project.source) {
    document.querySelector("#project-source-link").href = project.source;
    document.querySelector("#project-cta-row").hidden = false;
    document.querySelector("#project-reference-links").hidden = false;
    document.querySelector("#deliverables-heading").textContent = "What I can deliver";
  }
} else {
  document.querySelector(".project-detail").innerHTML = `
    <a class="back-link" href="index.html#portfolio"><span aria-hidden="true">←</span> Back to Project Portfolio</a>
    <section class="project-not-found">
      <p class="eyebrow">Project not found</p>
      <h1>This project isn’t available.</h1>
      <p>Choose a project from the portfolio to view its details.</p>
    </section>`;
}

if (project?.source) {
  const dialog = document.querySelector("#demo-dialog");
  const form = document.querySelector("#demo-request-form");
  const dateInput = document.querySelector("#demo-datetime");
  const timezoneNote = document.querySelector("#demo-timezone");
  const status = document.querySelector("#demo-form-status");
  const submitButton = document.querySelector("#submit-demo-request");
  const config = window.EMAILJS_CONFIG || {};
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "Local time";
  timezoneNote.textContent = `Your selected time is in ${timeZone}.`;

  const now = new Date();
  const localNow = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  dateInput.min = localNow.toISOString().slice(0, 16);
  dateInput.addEventListener("input", () => dateInput.setCustomValidity(""));

  document.querySelector("#open-demo-request").addEventListener("click", () => {
    status.textContent = "";
    dialog.showModal();
  });

  document.querySelector("#close-demo-request").addEventListener("click", () => dialog.close());
  document.querySelector("#cancel-demo-request").addEventListener("click", () => dialog.close());

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.className = "demo-form-status";
    status.textContent = "";

    if (form.elements.website.value) {
      status.classList.add("is-error");
      status.textContent = "The request could not be submitted. Please try again.";
      return;
    }

    if (!config.publicKey || !config.serviceId || !config.templateId) {
      status.classList.add("is-error");
      status.textContent = "Demo request email is not configured yet. Please email contact@nekhilesh.in directly.";
      return;
    }

    const requestedAt = new Date(dateInput.value);
    if (Number.isNaN(requestedAt.getTime()) || requestedAt <= new Date()) {
      dateInput.setCustomValidity("Choose a date and time in the future.");
      dateInput.reportValidity();
      return;
    }
    dateInput.setCustomValidity("");

    submitButton.disabled = true;
    submitButton.textContent = "Sending…";
    status.textContent = "Sending your request…";

    const formData = new FormData(form);
    const templateParams = {
      project_name: project.title,
      from_name: formData.get("name"),
      from_email: formData.get("email"),
      company: formData.get("company") || "Not provided",
      preferred_datetime: formData.get("preferred_datetime"),
      time_zone: timeZone,
      message: formData.get("message") || "No additional details provided"
    };

    try {
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: config.serviceId,
          template_id: config.templateId,
          user_id: config.publicKey,
          template_params: templateParams
        })
      });

      if (!response.ok) {
        throw new Error(`Email delivery service returned ${response.status}.`);
      }

      status.classList.add("is-success");
      status.textContent = "Thanks! Your demo request was sent. We’ll be in touch to confirm the time.";
      form.reset();
      dateInput.min = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    } catch (error) {
      status.classList.add("is-error");
      status.textContent = "Your request could not be sent. Please try again or email contact@nekhilesh.in.";
      console.error("Demo request email failed:", error);
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Request Demo";
    }
  });
}
