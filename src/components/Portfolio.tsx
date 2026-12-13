import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import portrait from "../assets/images/omprakash-reddy.jpg";
import "./Portfolio.scss";

const resumeUrl = "/Omprakashreddy-Saggam-CV.pdf";
const emailJsConfig = {
  serviceId: "service_ac3v5jb",
  templateId: "template_csqnhs4",
  publicKey: "GAIeFnLSGbIg_wvEE",
};
const projectFilters = ["All", "Healthcare", "Payments", "Commerce", "Migration"];
const contactIntents = [
  "Permanent role",
  "Contract opportunity",
  "Project collaboration",
  "Other",
];

const skillGroups = [
  {
    name: "Backend & APIs",
    skills: [
      { logos: ["java.svg"], name: "Java 8 / 11 / 17 / 21" },
      { logos: ["spring.svg"], name: "Spring Boot" },
      { logos: ["thymeleaf.svg"], name: "Thymeleaf" },
      { logos: ["spring.svg"], name: "Spring Security" },
      { logos: ["hibernate.svg"], name: "Spring Data JPA / Hibernate" },
      { logos: ["quarkus.svg"], name: "Quarkus" },
      { logos: ["java.svg"], name: "J2EE / JSP / Servlets" },
      { logos: ["openapi.svg"], name: "REST APIs / OpenAPI" },
      { logos: ["spring.svg"], name: "API Gateway" },
      {
        logos: ["jsonwebtokens.svg", "keycloak.svg"],
        name: "JWT Authentication",
      },
      { logos: ["keycloak.svg"], name: "Keycloak" },
      { logos: ["java.svg", "spring.svg"], name: "Microservices / DDD" },
    ],
  },
  {
    name: "Frontend",
    skills: [
      { logos: ["react.svg"], name: "React" },
      { logos: ["angular.svg"], name: "Angular" },
      { logos: ["typescript.svg"], name: "TypeScript" },
      { logos: ["javascript.svg"], name: "JavaScript" },
      { logos: ["redux.svg", "rxjs.svg"], name: "Redux / RxJS" },
      { logos: ["html5.svg"], name: "HTML5" },
      { logos: ["css3.svg"], name: "CSS3" },
      { logos: ["tailwindcss.svg"], name: "Tailwind CSS" },
      { logos: ["bootstrap.svg"], name: "Bootstrap" },
      { logos: ["sass.svg"], name: "Sass / SCSS" },
    ],
  },
  {
    name: "Data & Delivery",
    skills: [
      { logos: ["postgresql.svg", "mysql.svg"], name: "PostgreSQL / MySQL" },
      { logos: ["apachekafka.svg"], name: "Apache Kafka" },
      { logos: ["redis.svg", "elasticsearch.svg"], name: "Redis / Elasticsearch" },
      { logos: ["docker.svg"], name: "Docker" },
      { logos: ["kubernetes.svg"], name: "Kubernetes" },
      { logos: ["gitlab.svg", "github.svg"], name: "GitLab / GitHub CI/CD" },
      { logos: ["maven.svg"], name: "Maven" },
      { logos: ["sonarqube.svg"], name: "SonarQube" },
      { logos: ["prometheus.svg"], name: "Prometheus" },
      { logos: ["grafana.svg"], name: "Grafana" },
      { logos: ["amazonwebservices.svg"], name: "AWS" },
      { logos: ["junit.svg"], name: "JUnit / Mockito / Testcontainers" },
      { logos: ["openapi.svg"], name: "Technical Documentation" },
    ],
  },
];

const marqueeSkills = skillGroups.flatMap((group) => group.skills);

const areas = [
  {
    number: "01",
    title: "Backend & APIs",
    description:
      "Reliable Java services, secure REST APIs, and maintainable microservice architectures built around real business workflows.",
    tags: [
      "Java",
      "Spring Boot",
      "Thymeleaf",
      "Quarkus",
      "Spring Security",
      "API Gateway",
      "JWT",
      "Keycloak",
    ],
  },
  {
    number: "02",
    title: "Frontend engineering",
    description:
      "Accessible, responsive web applications that bring backend capabilities together in clear and useful user experiences.",
    tags: [
      "React",
      "Angular",
      "TypeScript",
      "RxJS",
      "Tailwind CSS",
      "Bootstrap",
      "Sass / SCSS",
    ],
  },
  {
    number: "03",
    title: "Delivery & quality",
    description:
      "Practical automation, testing, observability, and documentation that help teams ship with confidence.",
    tags: [
      "Docker",
      "GitLab CI/CD",
      "JUnit",
      "SonarQube",
      "Prometheus",
      "Grafana",
      "Technical Documentation",
    ],
  },
];

const projects = [
  {
    number: "01",
    name: "MediBridge",
    category: "Healthcare platform",
    filter: "Healthcare",
    period: "Aug 2026 - Present",
    description:
      "A healthcare platform connecting patients and professionals through secure, scalable services and search.",
    details: [
      "Video appointments with a waiting queue, laboratory services, medications, and SOS features.",
      "Stripe payments with webhook and transaction-status handling.",
    ],
    stack: [
      "Java",
      "Spring Boot",
      "Angular",
      "Keycloak",
      "Kafka",
      "PostgreSQL",
    ],
    style: "medi",
    mark: "MB",
  },
  {
    number: "02",
    name: "Projxty",
    category: "Full-stack application",
    filter: "Payments",
    period: "Feb 2025 - Feb 2026",
    description:
      "A microservices application with a React interface and Spring Boot services for a complete product experience.",
    details: [
      "Integrated Razorpay and Stripe payments, including webhooks and transaction tracking.",
      "Added JWT-based role management, PostgreSQL data modeling, and Redis caching.",
    ],
    stack: [
      "Spring Boot",
      "React",
      "PostgreSQL",
      "Redis",
      "Stripe",
      "Docker",
    ],
    style: "projxty",
    mark: "PX",
  },
  {
    number: "03",
    name: "ZubHub Commerce",
    category: "E-commerce",
    filter: "Commerce",
    period: "Aug 2025 - Oct 2025",
    description:
      "A microservices commerce platform spanning catalog, cart, orders, payments, and user accounts.",
    details: [
      "Connected services with REST APIs and Kafka events behind an API Gateway.",
      "Implemented secure payment flows, JWT authentication, Docker deployment, and JUnit tests.",
    ],
    stack: [
      "Spring Boot",
      "React",
      "Kafka",
      "REST APIs",
      "JWT",
      "JUnit",
    ],
    style: "zubhub",
    mark: "ZH",
  },
  {
    number: "04",
    name: "Legacy HRMS modernization",
    category: "Platform migration",
    filter: "Migration",
    period: "Feb 2024 - Feb 2025",
    description:
      "Incrementally modernized a production HRMS while preserving business rules and improving service reliability.",
    details: [
      "Migrated J2EE, JSP, and Servlet workflows toward Spring Boot services and a React frontend.",
      "Improved REST APIs, SQL performance, incident resolution, and unit-test coverage.",
    ],
    stack: [
      "J2EE",
      "Spring Boot",
      "React",
      "JSP / Servlets",
      "JDBC",
      "SQL",
    ],
    style: "hrms",
    mark: "HR",
  },
];

const experiences = [
  {
    period: "Feb 2026 - Aug 2026",
    location: "Paris, France",
    role: "Full-Stack Software Engineer Intern",
    company: "Orange Innovation",
    companyLogo: "orange.svg",
    points: [
      "Delivered four Evolution platform modules - Monitoring, Customers, Resources, and Inventory - to centralize internal workflows.",
      "Built services with Quarkus and Spring Boot and an Angular / TypeScript frontend communicating through REST APIs.",
      "Containerized services with Docker and integrated GitLab CI/CD and SonarQube quality gates.",
      "Produced OpenAPI documentation and diagrams, collaborating with product, UX, architecture, and DevOps in Scrum.",
    ],
  },
  {
    period: "Aug 2025 - Oct 2025",
    location: "Paris, France",
    role: "Full-Stack Java Developer (Contract)",
    company: "ZubHub",
    companyLogo: "zubhub.jpg",
    points: [
      "Designed, built, tested, and deployed Spring Boot services for catalog, cart, orders, payment, and users, with a React frontend.",
      "Integrated online payments, webhooks, and transaction-status handling.",
      "Connected services with REST APIs and Kafka; implemented API Gateway and Spring Security / JWT authentication.",
      "Containerized the platform with Docker and delivered Swagger / OpenAPI documentation and JUnit tests.",
    ],
  },
  {
    period: "Feb 2025 - Feb 2026",
    location: "Remote",
    role: "Full-Stack Java Developer",
    company: "Projxty",
    companyLogo: "projxty.jpg",
    points: [
      "Built a full-stack application on a microservices architecture with Spring Boot REST APIs and a React frontend.",
      "Integrated Razorpay and Stripe payments, webhooks, and transaction-status tracking.",
      "Implemented JWT-based roles, PostgreSQL data modeling and optimization, and Redis caching.",
      "Added JUnit tests, Swagger / OpenAPI documentation, and Docker-based CI/CD delivery.",
    ],
  },
  {
    period: "Feb 2024 - Feb 2025",
    location: "Chandigarh, India",
    role: "Junior Java Software Engineer",
    company: "YIRON Technologies Pvt Ltd",
    companyLogo: "yiron-mark.png",
    points: [
      "Maintained a production J2EE HRMS, resolving incidents, optimizing SQL, and improving reliability.",
      "Contributed to an incremental migration from JSP / Servlets to Spring Boot microservices and a React frontend.",
      "Improved REST APIs, refactored code, and added unit tests and code reviews in an Agile team.",
    ],
  },
];

const education = [
  {
    period: "Mar 2025 - Aug 2026",
    degree: "MSc Software Engineering",
    institution: "EPITA School of Computer Science and Engineering",
    location: "Paris, France",
    logo: "epita.jpg",
  },
  {
    period: "2020 - 2024",
    degree: "Bachelor in Computer Science and Engineering",
    institution: "Lovely Professional University",
    location: "Punjab, India",
    logo: "lpu.png",
  },
];

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/om-prakash-reddy-saggam/",
  },
  { label: "GitHub", href: "https://github.com/omprakashsaggam" },
  { label: "GitHub (alternate)", href: "https://github.com/omprakash12001378" },
];

function Arrow({
  diagonal = false,
  direction = "right",
}: {
  diagonal?: boolean;
  direction?: "left" | "right";
}) {
  return (
    <span aria-hidden="true" className="arrow-mark">
      {diagonal ? "↗" : direction === "left" ? "←" : "→"}
    </span>
  );
}

function moveTabOnKeyDown(
  event: React.KeyboardEvent<HTMLButtonElement>,
  index: number,
  count: number,
  idPrefix: string,
  select: (nextIndex: number) => void
) {
  let nextIndex = index;

  if (event.key === "ArrowRight" || event.key === "ArrowDown") {
    nextIndex = (index + 1) % count;
  } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
    nextIndex = (index - 1 + count) % count;
  } else if (event.key === "Home") {
    nextIndex = 0;
  } else if (event.key === "End") {
    nextIndex = count - 1;
  } else {
    return;
  }

  event.preventDefault();
  select(nextIndex);
  document.getElementById(`${idPrefix}-${nextIndex}`)?.focus();
}

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = [
    ["About", "#about"],
    ["Expertise", "#expertise"],
    ["Work", "#projects"],
    ["Experience", "#experience"],
    ["Education", "#education"],
  ];

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <a
          aria-label="Omprakashreddy SAGGAM - home"
          className="brand"
          href="#home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-mark">OS</span>
          <span>Omprakashreddy SAGGAM</span>
        </a>
        <button
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <span />
          <span />
        </button>
        <nav
          aria-label="Primary navigation"
          className={`primary-navigation${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
        >
          {navItems.map(([label, href]) => (
            <a href={href} key={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a
            className="nav-cta"
            href="#contact"
            onClick={() => setMenuOpen(false)}
          >
            Let&apos;s talk <Arrow diagonal />
          </a>
        </nav>
      </header>
    </>
  );
}

function SectionHeading({
  eyebrow,
  title,
  copy,
  id,
}: {
  eyebrow: string;
  title: React.ReactNode;
  copy?: string;
  id: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {copy && <p className="section-intro">{copy}</p>}
    </div>
  );
}

function Portfolio() {
  const [activeArea, setActiveArea] = useState(0);
  const [activeSkillGroup, setActiveSkillGroup] = useState(0);
  const [activeProjectFilter, setActiveProjectFilter] = useState("All");
  const [activeExperience, setActiveExperience] = useState(0);
  const [contactIntent, setContactIntent] = useState(contactIntents[0]);
  const [isSending, setIsSending] = useState(false);
  const [contactStatus, setContactStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const visibleProjects = projects.filter(
    (project) =>
      activeProjectFilter === "All" || project.filter === activeProjectFilter
  );
  const selectedExperience = experiences[activeExperience];
  const selectedSkillGroup = skillGroups[activeSkillGroup];

  async function sendContactEmail(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSending) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !message) {
      setContactStatus({
        type: "error",
        message: "Please complete all fields before sending.",
      });
      return;
    }

    const subject = `${contactIntent} - Portfolio enquiry`;
    setIsSending(true);
    setContactStatus(null);

    try {
      const response = await emailjs.send(
        emailJsConfig.serviceId,
        emailJsConfig.templateId,
        {
          name,
          email,
          from_name: name,
          from_email: email,
          reply_to: email,
          subject,
          message,
          contact_reason: contactIntent,
        },
        { publicKey: emailJsConfig.publicKey }
      );

      if (response.status < 200 || response.status >= 300) {
        throw new Error(`EmailJS returned status ${response.status}`);
      }

      form.reset();
      setContactStatus({
        type: "success",
        message: "Your message was sent successfully. Thank you!",
      });
    } catch (error) {
      console.error("EmailJS contact form failed", error);
      setContactStatus({
        type: "error",
        message:
          "Your message could not be sent. Please try again or email me directly.",
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className="portfolio-page">
      <Navigation />
      <main id="main">
        <section aria-labelledby="hero-title" className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="availability">
              <span className="availability-dot" />
              Available for permanent roles · France / Europe
            </p>
            <p className="eyebrow">Full-Stack Java Developer · Paris, France</p>
            <h1 id="hero-title">
              Building software from <span>the service layer</span> to the screen.
            </h1>
            <p className="hero-summary">
              I&apos;m Omprakashreddy SAGGAM, a full-stack engineer focused on
              Java, Spring Boot, microservices, and modern web applications.
              I turn complex workflows into secure, dependable products.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                Let&apos;s work together <Arrow diagonal />
              </a>
              <a
                className="button button-secondary"
                download
                href={resumeUrl}
              >
                Download CV <Arrow diagonal />
              </a>
            </div>
            <div className="hero-socials" aria-label="Social profiles">
              {socialLinks.map((link) => (
                <a
                  href={link.href}
                  key={link.label}
                  rel="noreferrer"
                  target="_blank"
                >
                  {link.label} <Arrow diagonal />
                </a>
              ))}
            </div>
          </div>
          <div className="hero-portrait">
            <div className="portrait-frame">
              <img
                alt="Portrait of Omprakashreddy SAGGAM"
                loading="eager"
                src={portrait}
              />
            </div>
            <div className="portrait-note">
              <span className="portrait-note-mark">02+</span>
              <span>
                years building
                <br />
                full-stack products
              </span>
            </div>
            <div className="portrait-location">
              <span className="availability-dot" />
              Paris, France
            </div>
          </div>
        </section>

        <section aria-label="Technologies" className="technology-strip">
          <p>Tools I work with</p>
          <div className="technology-window">
            <div className="technology-track">
              {[...marqueeSkills, ...marqueeSkills].map((skill, index) => {
                const isDuplicate = index >= marqueeSkills.length;
                return (
                  <span
                    aria-hidden={isDuplicate}
                    aria-label={isDuplicate ? undefined : skill.name}
                    className="technology-item"
                    key={`${skill.name}-${index}`}
                    role={isDuplicate ? undefined : "img"}
                  >
                    {skill.logos.map((logo, logoIndex) => (
                      <img
                        alt=""
                        className="technology-logo"
                        key={`${logo}-${logoIndex}`}
                        src={`/logos/skills/${logo}`}
                      />
                    ))}
                  </span>
                );
              })}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="about-title"
          className="section-wrap about-section"
          id="about"
        >
          <SectionHeading
            copy="With 2+ years of experience across legacy systems and modern product teams, I connect backend engineering, frontend delivery, and the practical work that gets software into production."
            eyebrow="A little about me"
            id="about-title"
            title={
              <>
                Full-stack thinking, <span>built for real work.</span>
              </>
            }
          />
          <div className="about-grid">
            <article className="about-note">
              <span className="note-symbol" aria-hidden="true">
                01
              </span>
              <h3>My focus</h3>
              <p>
                Build secure, maintainable applications: from Java services
                and data models to responsive React and Angular interfaces.
                I care about the details that make a product reliable after
                it ships.
              </p>
            </article>
            <article className="about-note about-note-accent">
              <span className="note-symbol" aria-hidden="true">
                02
              </span>
              <h3>How I work</h3>
              <p>
                I work iteratively with product, UX, architecture, and DevOps
                teams - clarifying requirements, reviewing code, documenting
                decisions, and improving quality throughout delivery.
              </p>
            </article>
            <div className="about-stats" aria-label="Profile highlights">
              <div>
                <strong>2+</strong>
                <span>years of experience</span>
              </div>
              <div>
                <strong>4</strong>
                <span>platform modules delivered at Orange</span>
              </div>
              <div>
                <strong>FR / EN</strong>
                <span>French intermediate · English fluent</span>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="expertise-title"
          className="section-wrap expertise-section"
          id="expertise"
        >
          <SectionHeading
            copy="From the first API contract to the last quality gate, I enjoy working across the full product lifecycle."
            eyebrow="What I bring"
            id="expertise-title"
            title={
              <>
                Engineering across <span>the stack.</span>
              </>
            }
          />
          <div className="areas-grid" id="expertise-cards">
            {areas.map((area, index) => (
              <article
                className={`area-card${index === activeArea ? " is-current" : ""}`}
                id={`area-card-${index}`}
                key={area.number}
              >
                <div className="area-card-top">
                  <span>{area.number}</span>
                  <Arrow diagonal />
                </div>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <div className="tag-list">
                  {area.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div aria-label="Expertise carousel" className="expertise-controls" role="group">
            <button
              aria-label="Previous expertise area"
              className="expertise-arrow"
              disabled={activeArea === 0}
              onClick={() =>
                setActiveArea((current) => Math.max(0, current - 1))
              }
              type="button"
            >
              <Arrow direction="left" />
            </button>
            <div className="expertise-dots">
              {areas.map((area, index) => (
                <button
                  aria-controls={`area-card-${index}`}
                  aria-label={`Show ${area.title}`}
                  aria-pressed={index === activeArea}
                  className={index === activeArea ? "is-current" : ""}
                  key={area.number}
                  onClick={() => setActiveArea(index)}
                  type="button"
                />
              ))}
            </div>
            <button
              aria-label="Next expertise area"
              className="expertise-arrow"
              disabled={activeArea === areas.length - 1}
              onClick={() =>
                setActiveArea((current) =>
                  Math.min(areas.length - 1, current + 1)
                )
              }
              type="button"
            >
              <Arrow />
            </button>
          </div>
          <div className="skill-groups">
            <div className="skill-groups-heading">
              <p className="eyebrow">Technical toolkit</p>
              <h3>What I work with daily</h3>
            </div>
            <div aria-label="Skill categories" className="skill-group-tabs" role="group">
              {skillGroups.map((group, index) => (
                <button
                  aria-pressed={index === activeSkillGroup}
                  className={index === activeSkillGroup ? "is-current" : ""}
                  key={group.name}
                  onClick={() => setActiveSkillGroup(index)}
                  type="button"
                >
                  <span>{group.name}</span>
                  <span className="skill-group-count">{group.skills.length}</span>
                </button>
              ))}
            </div>
            <div
              aria-label={`${selectedSkillGroup.name} skills`}
              className="skill-cards-grid"
              role="list"
            >
              {selectedSkillGroup.skills.map((skill, index) => (
                <article className="skill-card" key={skill.name} role="listitem">
                  <span className="skill-card-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span aria-hidden="true" className="skill-card-logos">
                    {skill.logos.map((logo) => (
                      <img
                        alt=""
                        key={logo}
                        loading="lazy"
                        decoding="async"
                        src={`/logos/skills/${logo}`}
                      />
                    ))}
                  </span>
                  <span className="skill-card-name">{skill.name}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="projects-title"
          className="section-wrap projects-section"
          id="projects"
        >
          <SectionHeading
            copy="A selection of product and platform work spanning healthcare, commerce, payments, and legacy modernization."
            eyebrow="Selected work"
            id="projects-title"
            title={
              <>
                Projects with <span>purpose.</span>
              </>
            }
          />
          <div className="project-showcase-controls">
            <div aria-label="Project filters" className="project-filters" role="group">
              {projectFilters.map((filter) => (
                <button
                  aria-pressed={activeProjectFilter === filter}
                  className={
                    activeProjectFilter === filter ? "is-selected" : ""
                  }
                  key={filter}
                  onClick={() => setActiveProjectFilter(filter)}
                  type="button"
                >
                  {filter}
                </button>
              ))}
            </div>
            <p aria-live="polite" className="project-count">
              {visibleProjects.length}{" "}
              {visibleProjects.length === 1 ? "project" : "projects"}
            </p>
          </div>
          <div className="projects-grid">
            {visibleProjects.map((project) => (
              <article className="project-card" key={project.name}>
                <div
                  aria-hidden="true"
                  className={`project-art project-art-${project.style}`}
                >
                  <div className="project-art-top">
                    <span>{project.category}</span>
                    <span>{project.number}</span>
                  </div>
                  <div className="project-art-mark">{project.mark}</div>
                  <div className="project-art-caption">
                    <span>{project.name}</span>
                    <span>Full-stack / services</span>
                  </div>
                </div>
                <div className="project-card-content">
                  <div className="project-heading">
                    <div>
                      <p className="eyebrow">{project.category}</p>
                      <h3>{project.name}</h3>
                    </div>
                    <span className="project-period">{project.period}</span>
                  </div>
                  <p className="project-description">{project.description}</p>
                  <ul className="project-details">
                    {project.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                  <div className="tag-list">
                    {project.stack.map((item) => (
                      <span className="tag" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="process-title" className="process-section">
          <div className="section-wrap">
            <SectionHeading
              copy="A thoughtful, collaborative approach keeps the work understandable and the delivery predictable."
              eyebrow="From idea to release"
              id="process-title"
              title={
                <>
                  How I approach <span>the work.</span>
                </>
              }
            />
            <ol className="process-grid">
              {[
                [
                  "01",
                  "Understand",
                  "Clarify the user need, business rules, constraints, and what success should look like.",
                ],
                [
                  "02",
                  "Shape",
                  "Agree on service boundaries, API contracts, data flows, and a delivery plan with the team.",
                ],
                [
                  "03",
                  "Build",
                  "Develop the services and interface in small increments, with tests and code reviews.",
                ],
                [
                  "04",
                  "Ship & improve",
                  "Document, automate, monitor, and use feedback to keep improving the product.",
                ],
              ].map(([number, title, copy]) => (
                <li className="process-card" key={number}>
                  <span className="process-number">{number}</span>
                  <span className="process-line" aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          aria-labelledby="experience-title"
          className="section-wrap experience-section"
          id="experience"
        >
          <SectionHeading
            copy="Experience across enterprise platforms, contract delivery, product development, and the modernization of a production legacy system."
            eyebrow="Career history"
            id="experience-title"
            title={
              <>
                Professional <span>experience.</span>
              </>
            }
          />
          <div className="experience-layout">
            <div
              aria-label="Career timeline"
              className="experience-tabs"
              role="tablist"
            >
              {experiences.map((experience, index) => (
                <button
                  aria-controls="experience-panel"
                  aria-selected={activeExperience === index}
                  className={
                    activeExperience === index
                      ? "experience-tab is-selected"
                      : "experience-tab"
                  }
                  id={`experience-tab-${index}`}
                  key={experience.company}
                  onClick={() => setActiveExperience(index)}
                  onKeyDown={(event) =>
                    moveTabOnKeyDown(
                      event,
                      index,
                      experiences.length,
                      "experience-tab",
                      setActiveExperience
                    )
                  }
                  role="tab"
                  tabIndex={activeExperience === index ? 0 : -1}
                  type="button"
                >
                  <span className="experience-tab-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="experience-tab-period">
                    {experience.period}
                  </span>
                  <strong className="experience-tab-company">
                    <img
                      alt=""
                      loading="lazy"
                      src={`/logos/organizations/${experience.companyLogo}`}
                    />
                    {experience.company}
                  </strong>
                  <span>{experience.role}</span>
                </button>
              ))}
            </div>
            <article
              aria-labelledby={`experience-tab-${activeExperience}`}
              className="experience-panel"
              id="experience-panel"
              role="tabpanel"
              tabIndex={0}
            >
              <div className="experience-panel-heading">
                <div>
                  <p className="eyebrow">{selectedExperience.period}</p>
                  <h3>{selectedExperience.role}</h3>
                  <p className="experience-company">
                    <img
                      alt=""
                      loading="lazy"
                      src={`/logos/organizations/${selectedExperience.companyLogo}`}
                    />
                    {selectedExperience.company}
                  </p>
                </div>
                <span className="experience-location">
                  {selectedExperience.location}
                </span>
              </div>
              <ul>
                {selectedExperience.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          </div>
          <a className="text-link" download href={resumeUrl}>
            Get the complete experience in my CV <Arrow diagonal />
          </a>
        </section>

        <section
          aria-labelledby="education-title"
          className="section-wrap education-section"
          id="education"
        >
          <SectionHeading
            copy="A strong software engineering foundation, with continued learning through practical product work."
            eyebrow="Education & languages"
            id="education-title"
            title={
              <>
                Learning that keeps <span>moving.</span>
              </>
            }
          />
          <div className="education-grid">
            {education.map((item) => (
              <article className="education-card" key={item.institution}>
                <img
                  alt=""
                  className="education-logo"
                  loading="lazy"
                  src={`/logos/education/${item.logo}`}
                />
                <div className="education-content">
                  <p className="eyebrow">{item.period}</p>
                  <h3>{item.degree}</h3>
                  <p className="education-institution">{item.institution}</p>
                  <p className="education-location">{item.location}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="languages-block">
            <h3>Languages</h3>
            <div className="language-list">
              {[
                ["English", "Fluent"],
                ["French", "Intermediate"],
                ["Hindi", "Native"],
                ["Telugu", "Mother tongue"],
              ].map(([language, level]) => (
                <div className="language-item" key={language}>
                  <strong>{language}</strong>
                  <span>{level}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="contact-title" className="contact-section" id="contact">
          <div className="section-wrap contact-wrap">
            <div className="contact-copy">
              <p className="eyebrow">Have a role in mind?</p>
              <h2 id="contact-title">
                Let&apos;s build something <span>useful.</span>
              </h2>
              <p>
                I&apos;m available immediately for a permanent position and
                open to opportunities across France and Europe. Reach out and
                tell me what your team is building.
              </p>
              <a
                className="button button-light"
                href="mailto:omprakashreddysaggam9541@gmail.com"
              >
                Email Omprakashreddy <Arrow diagonal />
              </a>
            </div>
            <div className="contact-side">
              <div className="contact-details">
                <a href="mailto:omprakashreddysaggam9541@gmail.com">
                  <span>Email</span>
                  <strong>omprakashreddysaggam9541@gmail.com</strong>
                  <Arrow diagonal />
                </a>
                <a href="tel:+33753333839">
                  <span>Phone</span>
                  <strong>+33 7 53 33 38 39</strong>
                  <Arrow diagonal />
                </a>
                <div>
                  <span>Based in</span>
                  <strong>Paris, France · Mobile across France / Europe</strong>
                </div>
                <div className="contact-socials">
                  {socialLinks.map((link) => (
                    <a
                      href={link.href}
                      key={link.label}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {link.label} <Arrow diagonal />
                    </a>
                  ))}
                </div>
                <a className="contact-cv" download href={resumeUrl}>
                  Download my CV <Arrow diagonal />
                </a>
              </div>
              <form className="contact-form" onSubmit={sendContactEmail}>
                <div className="contact-form-heading">
                  <p className="eyebrow">Quick introduction</p>
                  <h3>What would you like to discuss?</h3>
                </div>
                <div
                  aria-label="Contact reason"
                  className="contact-intents"
                  role="group"
                >
                  {contactIntents.map((intent) => (
                    <button
                      aria-pressed={contactIntent === intent}
                      className={
                        contactIntent === intent ? "is-selected" : ""
                      }
                      key={intent}
                      onClick={() => setContactIntent(intent)}
                      type="button"
                    >
                      {intent}
                    </button>
                  ))}
                </div>
                <label htmlFor="contact-name">Your name</label>
                <input
                  autoComplete="name"
                  id="contact-name"
                  name="name"
                  placeholder="Your name"
                  required
                />
                <label htmlFor="contact-email">Email address</label>
                <input
                  autoComplete="email"
                  id="contact-email"
                  name="email"
                  placeholder="you@example.com"
                  required
                  type="email"
                />
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="A few details about the opportunity..."
                  required
                  rows={4}
                />
                <button
                  className="contact-submit"
                  disabled={isSending}
                  type="submit"
                >
                  {isSending ? "Sending..." : "Send message"} <Arrow diagonal />
                </button>
                <p className="contact-form-note">
                  Sent directly through EmailJS. This portfolio does not store
                  your message.
                </p>
                {contactStatus && (
                  <p
                    aria-live={
                      contactStatus.type === "error" ? "assertive" : "polite"
                    }
                    className={`contact-form-status is-${contactStatus.type}`}
                    role={
                      contactStatus.type === "error" ? "alert" : "status"
                    }
                  >
                    {contactStatus.message}
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <a className="brand" href="#home">
          <span className="brand-mark">OS</span>
          <span>Omprakashreddy SAGGAM</span>
        </a>
        <p>Full-Stack Java Developer · Designed and built with care.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default Portfolio;
