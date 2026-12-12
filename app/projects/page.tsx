import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    number: "01",
    id: "foodhouse",
    category: "LOGISTICS / REAL-TIME",
    title: "FoodHouse",
    subtitle: "The operational layer behind delivery",
    description:
      "A multi-platform marketplace connecting buyers, vendors, and delivery operations through live order visibility and practical tools.",
    stack: "React Native · Next.js · Go · WebSockets",
    mockup: "/mockups/foodhouse-cross-platform-v3.png",
  },
  {
    number: "02",
    id: "omala",
    category: "FOOD / ORDER OPERATIONS",
    title: "Omala Kitchen",
    subtitle: "WhatsApp-first kitchen commerce",
    description:
      "A customer ordering and kitchen operations platform connecting public menus, delivery status and the work happening behind every order.",
    stack: "Web · Operations · WhatsApp",
    mockup: "/mockups/omala-kitchen-final.png",
  },
  {
    number: "03",
    id: "cliqvotes",
    category: "VOTING / EVENTS",
    title: "CliqVotes",
    subtitle: "Voting, payments, and live campaigns",
    description:
      "A voting platform for awards and festivals — web and WhatsApp voting, Mobile Money payments, live Host HQ operations, and public campaigns.",
    stack: "Realtime · Payments · Host HQ · Next.js",
    mockup: "/mockups/cliqvotes-cross-platform-v8-clean.png",
  },
  {
    number: "04",
    id: "vsorpay",
    category: "PAYMENTS / PLATFORM",
    title: "VsorPay",
    subtitle: "Cross-border money transfer infrastructure",
    description:
      "A reliable payment platform for moving money across borders, with the product experience and engineering foundation to make each transfer feel clear and dependable.",
    stack: "Go · gRPC · React Native · AWS",
    mockup: "/mockups/vsorpay-cross-platform-v2.png",
  },
  {
    number: "05",
    id: "itamba",
    category: "LEGAL / OFFLINE-FIRST",
    title: "Itamba",
    subtitle: "Legal research without a reliable connection",
    description:
      "An offline-first legal information platform that keeps research available in the moments connectivity cannot be assumed — across mobile and web.",
    stack: "React Native · Web · Sync · Go",
    mockup: "/mockups/itamba-cross-platform-v2.png",
  },
  {
    number: "06",
    id: "cassvita",
    category: "AGRICULTURE / OPERATIONS",
    title: "CassVita",
    subtitle: "A clearer view of agricultural supply chains",
    description:
      "A web platform for managing farmers, purchases, and operational reporting as the business grows and the data gets more complex.",
    stack: "Next.js · Node.js · MongoDB · Data",
    mockup: "/mockups/cassvita-dashboard-studio.png",
  },
]

export default function ProjectsPage() {
  return (
    <main className="portfolio-page">
      <section className="portfolio-shell portfolio-page-hero">
        <p className="portfolio-kicker">SELECTED WORK / 2021—2026</p>
        <div className="portfolio-page-hero-grid">
          <h1 className="portfolio-page-title">Work that has to hold up.</h1>
          <p className="portfolio-page-lede">
            I work across backend systems, product interfaces, and the decisions that connect them. These are a few of
            the platforms where that work has been tested in the real world.
          </p>
        </div>
      </section>

      <section className="portfolio-project-index" aria-label="Selected projects">
        <div className="portfolio-shell">
          {projects.map((project) => (
            <article className="portfolio-project-row" key={project.id}>
              <Link className="portfolio-project-row-link" href={`/projects/${project.id}`}>
                <div className="portfolio-project-copy">
                  <p className="portfolio-project-number">.{project.number}</p>
                  <p className="portfolio-kicker">{project.category}</p>
                  <h2>{project.title}</h2>
                  <p className="portfolio-project-subtitle">{project.subtitle}</p>
                  <p className="portfolio-project-description">{project.description}</p>
                  <div className="portfolio-project-meta">
                    <span>{project.stack}</span>
                    <span className="portfolio-project-link-label">
                      View case study <ArrowUpRight aria-hidden="true" size={18} />
                    </span>
                  </div>
                </div>
                <div className="portfolio-project-image-wrap">
                  <div className="portfolio-project-image">
                    <Image
                      src={project.mockup}
                      alt={`${project.title} product composition`}
                      fill
                      sizes="(max-width: 900px) 100vw, 58vw"
                    />
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="portfolio-page-cta">
        <div className="portfolio-shell portfolio-cta-row">
          <div>
            <p className="portfolio-kicker">NEXT PROJECT</p>
            <h2 className="portfolio-cta-title">Let&apos;s make the next one useful.</h2>
          </div>
          <Link className="portfolio-primary-button" href="/contact">
            Start a conversation <ArrowUpRight aria-hidden="true" size={18} />
          </Link>
        </div>
      </section>
    </main>
  )
}
