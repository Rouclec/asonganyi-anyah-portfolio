import Image from "next/image"
import Link from "next/link"
import { Apple, ArrowLeft, ArrowUpRight, Github, Globe, Smartphone } from "lucide-react"
import { notFound } from "next/navigation"

const projects = {
  itamba: {
    number: "01",
    category: "LEGAL / OFFLINE-FIRST",
    title: "Itamba",
    subtitle: "Legal research without a reliable connection",
    description:
      "An offline-first legal information platform for lawyers and law students who need research to remain available when connectivity cannot be assumed — on mobile and on the web.",
    challenge:
      "The product had to work offline while keeping data consistent across mobile and web. Sync could not be an afterthought: it was the product’s central promise.",
    solution:
      "Led mobile architecture and synchronization strategy with React Native/Expo, contributed to the web app experience, and collaborated with design on Figma-to-production UI. Backend involvement was lighter; the heavier lift was client architecture, sync behavior, and polished responsive surfaces for launch.",
    impact:
      "Uninterrupted legal content access in low-connectivity environments, with a synchronization model that can support future product features. Live at itamba.net as the product prepares for market.",
    technologies: ["React Native", "Expo", "Web", "Go", "Firebase", "PostgreSQL", "Offline-first", "Data sync"],
    links: {
      android: "https://play.google.com/store/apps/details?id=com.iknite.itambamobile",
      ios: "https://apps.apple.com/us/app/itamba-legal/id6752248222",
      web: "https://itamba.net",
    },
    mockup: "/mockups/itamba-cross-platform-v2.png",
    screenshots: [
      { src: "/itamba/web-library.png", alt: "Itamba web library", portrait: false },
      { src: "/itamba/web-bookmarks.png", alt: "Itamba web bookmarks", portrait: false },
      { src: "/itamba/library.png", alt: "Itamba mobile library", portrait: true },
      { src: "/itamba/article-details.png", alt: "Itamba article details", portrait: true },
    ],
  },
  cliqvotes: {
    number: "02",
    category: "VOTING / EVENTS",
    title: "CliqVotes",
    subtitle: "Voting, payments, and live campaigns",
    description:
      "A platform for awards and festival voting — fans vote on the web or WhatsApp, payments stay visible, and organizers run campaigns from Host HQ.",
    challenge:
      "Event voting has to feel instant for fans and trustworthy for organizers: payments, receipts, categories/nominees, and a control room that still works when traffic spikes.",
    solution:
      "Built and iterated on the public voting experience and Host HQ operations surfaces, including campaign setup, category/nominee management, and admin overview for payments and live events. Worked from design systems into pixel-accurate UI alongside designers.",
    impact:
      "Completed CliqVotes campaigns recorded 64,577 votes and 2,852 successful payments across CIMFEST and CITAL. The public demo keeps those results separate from its illustrative event content.",
    technologies: ["Next.js", "Realtime", "Mobile Money", "Payments", "Host HQ", "Admin analytics"],
    links: {
      android: "#",
      ios: "#",
      web: "https://cliqvotes.com",
    },
    mockup: "/mockups/cliqvotes-cross-platform-v8-clean.png",
    screenshots: [
      { src: "/cliqvotes/admin-overview.png", alt: "CliqVotes Host HQ admin overview", portrait: false },
      { src: "/cliqvotes/cimfest-public-event.png", alt: "CliqVotes public event screen", portrait: false },
      { src: "/cliqvotes/host-hq-cimfest-completed.png", alt: "CliqVotes completed CIMFEST Host HQ dashboard", portrait: false },
      { src: "/cliqvotes/host-setup-categories.png", alt: "CliqVotes Host HQ category setup", portrait: false },
    ],
  },
  vsorpay: {
    number: "03",
    category: "PAYMENTS / PLATFORM",
    title: "VsorPay",
    subtitle: "Cross-border money transfer infrastructure",
    description:
      "A cross-border money transfer platform designed around secure international transactions, settlement visibility, and the reliability people expect when money is moving.",
    challenge:
      "The platform needed a scalable service architecture, clear verification workflows, and dependable settlement tracking across borders without making the product feel complicated to use.",
    solution:
      "Served as Team Lead for a 4–5 person engineering team. Designed Go microservices with gRPC and Protobuf, type-safe SQLC queries, automated pipelines, and a React Native/Expo client supported by Jest and Maestro coverage. Collaborated with design on Figma-to-production UI.",
    impact:
      "A payment platform foundation with strongly typed services, tested transaction workflows, and release practices built for dependable iteration.",
    technologies: ["React Native", "Expo", "Go", "gRPC", "Protobuf", "PostgreSQL", "SQLC", "AWS", "CI/CD"],
    links: {
      android: "https://play.google.com/store/apps/details?id=com.vsorpay.android.iknite",
      ios: "https://apps.apple.com/us/app/vsorpay/id6448659878",
      web: "https://admindashboard.vsorpaytesting.xyz",
    },
    mockup: "/mockups/vsorpay-cross-platform-v2.png",
    screenshots: [
      { src: "/vsorpay/dashboard.png", alt: "VsorPay payment dashboard", portrait: false },
      { src: "/vsorpay/transaction-details-web.png", alt: "VsorPay transaction details", portrait: false },
      { src: "/vsorpay/confirm-transaction-details.png", alt: "VsorPay confirmation screen", portrait: true },
      { src: "/vsorpay/payment-complete.png", alt: "VsorPay completed payment", portrait: true },
    ],
  },
  foodhouse: {
    number: "04",
    category: "LOGISTICS / REAL-TIME",
    title: "FoodHouse",
    subtitle: "The operational layer behind delivery",
    description:
      "A multi-platform foodstuff delivery system connecting buyers and sellers through a practical mobile experience and an operations dashboard built for the work behind every order.",
    challenge:
      "The product had to keep buyers, vendors, and delivery operations moving together while orders changed in real time. That meant live status updates, inventory awareness, delivery locations, and payments across mobile and web.",
    solution:
      "Led end-to-end development of React Native and Expo apps, Go services with REST and WebSocket support, and a Next.js admin dashboard. I also helped shape the AWS infrastructure, CI/CD workflow, and review practices that kept the system maintainable as the team grew.",
    impact:
      "A multi-platform delivery ecosystem with clearer operational visibility, real-time order updates, and a foundation the team could continue extending.",
    technologies: ["React Native", "Expo", "Go", "Next.js", "PostgreSQL", "WebSockets", "AWS", "CI/CD"],
    links: {
      android: "https://play.google.com/store/apps/details?id=com.foodhousecmr.foodhouse",
      ios: "https://apps.apple.com/us/app/foodhouse-cm/id6747904153",
      web: "#",
    },
    mockup: "/mockups/foodhouse-cross-platform-v3.png",
    screenshots: [
      { src: "/foodhouse/dashboard.png", alt: "FoodHouse operations dashboard", portrait: false },
      { src: "/foodhouse/order-details.png", alt: "FoodHouse order details", portrait: false },
      { src: "/foodhouse/product-details.png", alt: "FoodHouse product details", portrait: true },
      { src: "/foodhouse/track-order.png", alt: "FoodHouse order tracking", portrait: true },
    ],
  },
  cassvita: {
    number: "05",
    category: "AGRICULTURE / OPERATIONS",
    title: "CassVita",
    subtitle: "A clearer view of agricultural supply chains",
    description:
      "A web platform helping agricultural companies manage farmers, track purchases, and see the operational story inside their supply chain.",
    challenge:
      "The system needed to remain understandable while the business requirements and operational data kept changing.",
    solution:
      "Worked across backend APIs, data models, Next.js dashboards, and visual reporting interfaces, translating evolving stakeholder needs into maintainable product workflows.",
    impact:
      "A flexible supply-chain platform for farmer management, purchase tracking, and operational reporting.",
    technologies: ["Next.js", "Node.js", "MongoDB", "AWS", "Data visualization", "REST APIs"],
    links: { android: "#", ios: "#", web: "#" },
    mockup: "/mockups/cassvita-dashboard-studio.png",
    screenshots: [
      { src: "/cassvita/cover.png", alt: "CassVita dashboard", portrait: false },
      { src: "/cassvita/report.png", alt: "CassVita report", portrait: false },
      { src: "/cassvita/farmers.png", alt: "CassVita farmer management", portrait: false },
    ],
  },
} as const

type Project = (typeof projects)[keyof typeof projects]

function ExternalLinks({ project }: { project: Project }) {
  const links = [
    [project.links.android, Smartphone, "Play Store"],
    [project.links.ios, Apple, "App Store"],
    [project.links.web, Globe, "Web app"],
  ] as const

  return (
    <div className="portfolio-detail-links">
      {links.map(([href, Icon, label]) => (
        <a key={label} href={href === "#" ? undefined : href} target={href === "#" ? undefined : "_blank"} rel="noopener noreferrer" className={href === "#" ? "is-disabled" : ""}>
          <Icon aria-hidden="true" size={16} /> {label}
        </a>
      ))}
    </div>
  )
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projects[slug as keyof typeof projects]
  if (!project) notFound()

  return (
    <main className="portfolio-page">
      <section className="portfolio-shell portfolio-detail-hero">
        <Link href="/projects" className="portfolio-back-link"><ArrowLeft aria-hidden="true" size={17} /> All work</Link>
        <div className="portfolio-detail-heading">
          <div>
            <p className="portfolio-project-number">.{project.number}</p>
            <p className="portfolio-kicker">{project.category}</p>
            <h1 className="portfolio-page-title">{project.title}</h1>
            <p className="portfolio-detail-subtitle">{project.subtitle}</p>
          </div>
          <p className="portfolio-detail-intro">{project.description}</p>
        </div>
        <div className="portfolio-detail-visual">
          <Image src={project.mockup} alt={`${project.title} product composition`} fill priority sizes="(max-width: 900px) 100vw, 80vw" />
        </div>
      </section>

      <section className="portfolio-detail-body portfolio-shell">
        <div className="portfolio-detail-story">
          <div className="portfolio-story-block"><p className="portfolio-kicker">01 / THE PROBLEM</p><h2>Make the hard part feel dependable.</h2><p>{project.challenge}</p></div>
          <div className="portfolio-story-block"><p className="portfolio-kicker">02 / THE WORK</p><h2>Good systems leave room for people.</h2><p>{project.solution}</p></div>
          <div className="portfolio-story-block"><p className="portfolio-kicker">03 / THE RESULT</p><h2>Useful is a technical outcome.</h2><p>{project.impact}</p></div>
        </div>
        <aside className="portfolio-detail-aside">
          <div><p className="portfolio-kicker">ROLE / TOOLKIT</p><div className="portfolio-tech-list">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div></div>
          <ExternalLinks project={project} />
          <a className="portfolio-detail-code-link" href="https://github.com/rouclec" target="_blank" rel="noopener noreferrer"><Github aria-hidden="true" size={16} /> GitHub <ArrowUpRight aria-hidden="true" size={16} /></a>
        </aside>
      </section>

      <section className="portfolio-shell portfolio-screenshot-section">
        <div className="portfolio-section-heading"><div><p className="portfolio-kicker">IN THE PRODUCT</p><h2 className="portfolio-section-title">A closer look.</h2></div><p className="portfolio-section-copy">The screens are part of the system too.</p></div>
        <div className="portfolio-screenshot-grid">
          {project.screenshots.map((screenshot) => (
            <figure className={`portfolio-screenshot ${screenshot.portrait ? "is-portrait" : ""}`} key={screenshot.src}>
              <Image src={screenshot.src} alt={screenshot.alt} fill sizes="(max-width: 700px) 100vw, 50vw" />
              <figcaption>{screenshot.alt}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="portfolio-page-cta"><div className="portfolio-shell portfolio-cta-row"><div><p className="portfolio-kicker">NEXT STEP</p><h2 className="portfolio-cta-title">Have a difficult system to make clearer?</h2></div><Link className="portfolio-primary-button" href="/contact">Let&apos;s talk <ArrowUpRight aria-hidden="true" size={18} /></Link></div></section>
    </main>
  )
}
