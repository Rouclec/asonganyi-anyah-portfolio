const experiences = [
  {
    title: "Engineering Manager",
    company: "Iknite Studio",
    period: "09/2026 — Present",
    description: "Lead engineering delivery across active products while staying hands-on with backend systems, architecture, quality, security, and AI-assisted engineering workflows.",
    achievements: [
      "Manage planning, assignments, dependencies, release readiness, defect triage, and incident follow-up",
      "Set expectations for architecture, code review, testing, documentation, security, and reproducible AI-assisted work",
      "Coach engineers through reviews and development plans while maintaining technical credibility across backend, mobile, and cloud delivery",
      "Create reusable engineering checklists, automation, templates, and runbooks that improve consistency across projects",
    ],
  },
  {
    title: "Engineering Lead / Team Lead",
    company: "Iknite Studio",
    period: "2023 — 2026",
    description: "Led teams of 4–5 engineers across payment, legal-information, food-delivery, voting, and operational platforms.",
    achievements: [
      "Designed and reviewed production systems using Go, gRPC, Protobuf, SQLC, Node.js, PostgreSQL, React Native, and Next.js",
      "Established CI/CD, automated testing, release practices, and engineering standards across mobile, backend, and dashboard services",
      "Led VsorPay payment architecture, Itamba offline-first synchronization, and real-time logistics workflows",
      "Mentored engineers and translated product requirements into maintainable architecture, delivery plans, and acceptance evidence",
    ],
  },
  {
    title: "Backend / Mobile Developer",
    company: "Iknite Studio",
    period: "04/2022 — 2023",
    description: "Developed backend services, REST APIs, mobile features, and React/Next.js dashboards for supply-chain and voting products.",
    achievements: [
      "Developed backend systems with Node.js and MongoDB for voting and supply-chain applications",
      "Built React and Next.js dashboards for operational reporting and data-backed workflows",
      "Contributed to mobile features, real-time updates, data models, and maintainable product interfaces",
    ],
  },
  {
    title: "Software Engineering Intern",
    company: "Iknite Studio",
    period: "09/2021 — 03/2022",
    description: "Academic internship during the final year of the B.Eng., working on backend features for a live production application.",
    achievements: ["Contributed backend features to Bohikor, a live production application, using Java and Spring Boot"],
  },
]

const skills = {
  frontend: ["React", "Next.js", "React Native", "Expo", "TypeScript", "Tailwind CSS"],
  backend: ["Node.js", "Go", "Express", "gRPC", "Protobuf", "Microservices", "REST APIs", "Spring Boot"],
  data: ["PostgreSQL", "MongoDB", "Firebase", "SQLC", "Data modelling"],
  delivery: ["Docker", "CI/CD", "GitHub Actions", "AWS", "CloudFormation"],
  practice: ["Git", "Jest", "Maestro", "Agile", "WebSockets", "Secure APIs"],
}

const additionalExperience = {
  title: "Remote Full-Stack Developer",
  company: "Camsol / GasVisor",
  period: "11/2022 — 11/2024",
  description: "Worked on an IoT gas-monitoring platform for homes and businesses, connecting device data to alerts, dashboards, and automated refill workflows.",
  tags: ["IoT gas monitoring", "APIs", "Telemetry", "Operational dashboards"],
}

export default function ExperiencePage() {
  return (
    <main className="portfolio-page">
      <section className="portfolio-shell portfolio-page-hero">
        <p className="portfolio-kicker">EXPERIENCE / HOW I WORK</p>
        <div className="portfolio-page-hero-grid">
          <h1 className="portfolio-page-title">Technical depth. Human pace.</h1>
          <p className="portfolio-page-lede">I move between architecture, delivery, and the conversations that help a team do its best work. The through-line is simple: make complicated systems easier to trust.</p>
        </div>
      </section>

      <section className="portfolio-experience-section">
        <div className="portfolio-shell">
          <div className="portfolio-section-heading portfolio-experience-heading"><div><p className="portfolio-kicker">THE TIMELINE</p><h2 className="portfolio-section-title">Where the work has taken me.</h2></div><p className="portfolio-section-copy">Engineering leadership with a hands-on bias.</p></div>
          <div className="portfolio-timeline">
            {experiences.map((experience, index) => (
              <article className="portfolio-timeline-row" key={`${experience.company}-${experience.title}`}>
                <div className="portfolio-timeline-index">.{String(index + 1).padStart(2, "0")}</div>
                <div className="portfolio-timeline-main"><p className="portfolio-kicker">{experience.company}</p><h3>{experience.title}</h3><p className="portfolio-timeline-period">{experience.period}</p><p className="portfolio-timeline-description">{experience.description}</p><ul>{experience.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}</ul></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="portfolio-additional-experience-section">
        <div className="portfolio-shell">
          <div className="portfolio-section-heading portfolio-experience-heading">
            <div><p className="portfolio-kicker">ADDITIONAL PRODUCT EXPERIENCE</p><h2 className="portfolio-section-title">Systems that run in the real world.</h2></div>
            <p className="portfolio-section-copy">Work that sits outside the featured project set.</p>
          </div>
          <article className="portfolio-additional-experience">
            <div>
              <p className="portfolio-kicker">{additionalExperience.company}</p>
              <h3>{additionalExperience.title}</h3>
              <p className="portfolio-timeline-period">{additionalExperience.period}</p>
            </div>
            <div>
              <p className="portfolio-additional-experience-description">{additionalExperience.description}</p>
              <div className="portfolio-additional-experience-tags">{additionalExperience.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </div>
          </article>
        </div>
      </section>

      <section className="portfolio-skills-section"><div className="portfolio-shell"><div className="portfolio-section-heading"><div><p className="portfolio-kicker">THE TOOLKIT</p><h2 className="portfolio-section-title">What I reach for.</h2></div><p className="portfolio-section-copy">Tools change. The way I reason about systems travels.</p></div><div className="portfolio-skills-grid">{Object.entries(skills).map(([category, items]) => <div className="portfolio-skill-group" key={category}><p className="portfolio-kicker">{category}</p><div>{items.map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}</div></div></section>

      <section className="portfolio-shell portfolio-education-section"><p className="portfolio-kicker">FOUNDATION</p><div className="portfolio-education-row"><div><h2>B.Eng. Computer Engineering</h2><p>Faculty of Engineering and Technology, University of Buea</p></div><span>2018 — 2022</span></div></section>
    </main>
  )
}
