const projects = {
  "commerce-platform": {
    title: "Cloud Commerce Platform",
    category: "E-commerce · Full stack",
    summary: "A sample commerce experience designed to make product discovery and checkout simple.",
    description: "This sample project demonstrates a responsive storefront backed by a secure API. The example scope includes a browsable catalog, customer account flow, and payment-ready checkout.",
    deliverables: [
      "Responsive storefront with product catalog and search",
      "Secure backend API for products, customers, and orders",
      "Checkout flow prepared for payment provider integration",
      "Automated tests and deployment pipeline"
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "REST API", "CI/CD"]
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

const project = projects[new URLSearchParams(window.location.search).get("id")];

if (project) {
  document.title = `${project.title} | Nekhilesh Kumar Bansod`;
  document.querySelector("#project-category").textContent = project.category;
  document.querySelector("#project-title").textContent = project.title;
  document.querySelector("#project-summary").textContent = project.summary;
  document.querySelector("#project-description").textContent = project.description;

  const deliverables = document.querySelector("#project-deliverables");
  project.deliverables.forEach((item) => {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    deliverables.append(listItem);
  });

  const technologies = document.querySelector("#project-technologies");
  project.technologies.forEach((technology) => {
    const tag = document.createElement("span");
    tag.className = "technology-tag";
    tag.textContent = technology;
    technologies.append(tag);
  });
} else {
  document.querySelector(".project-detail").innerHTML = `
    <a class="back-link" href="index.html#portfolio"><span aria-hidden="true">←</span> Back to Project Portfolio</a>
    <section class="project-not-found">
      <p class="eyebrow">Project not found</p>
      <h1>This project isn’t available.</h1>
      <p>Choose a project from the portfolio to view its details.</p>
    </section>`;
}
