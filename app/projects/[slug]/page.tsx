import Image from "next/image"
import Link from "next/link"
import { Apple, ArrowLeft, ArrowUpRight, Github, Globe, Smartphone } from "lucide-react"
import { notFound } from "next/navigation"

const projects = {
  itamba: {
    number: "05",
    category: "LEGAL / OFFLINE-FIRST",
    title: "Itamba",
    subtitle: "Legal research without a reliable connection",
    description:
      "Itamba is a legal research product for lawyers and law students. It brings a searchable library, saved material and article reading to web and mobile, including when the connection is unreliable.",
    challenge:
      "Legal research does not stop when the network does. The app needs to keep content available offline and sync changes safely when the connection returns, without making the user think about the sync process.",
    solution:
      "I led the React Native architecture and the sync work, helped shape the web experience, and worked closely with design to turn the screens into a usable product. I spent more time on the client side than the backend here.",
    impact:
      "The product keeps legal content available in low-connectivity situations and is live at itamba.net as the team prepares the wider launch.",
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
    number: "03",
    category: "VOTING / EVENTS",
    title: "CliqVotes",
    subtitle: "Voting, payments, and live campaigns",
    description:
      "CliqVotes runs voting for awards and festivals. It supports public event pages, categories and nominees, web and WhatsApp voting, Mobile Money checkout, receipts and a Host HQ for organisers.",
    challenge:
      "The same event has two very different needs: voting should be quick for fans, while organisers need confidence in nominees, payments, categories and campaign status. The platform keeps both sides consistent during live campaigns.",
    solution:
      "I wrote and maintained a large part of the public voting and Host HQ code. I worked on campaign setup, categories and nominees, payments, admin views and the interface fans actually use.",
    impact:
      "The platform has supported real campaigns, including CIMFEST and CITAL. Completed campaigns shown here recorded 64,577 votes and 2,852 successful payments.",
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
    number: "04",
    category: "PAYMENTS / PLATFORM",
    title: "VsorPay",
    subtitle: "Cross-border money transfer infrastructure",
    description:
      "VsorPay is a cross-border money transfer product. It combines mobile onboarding, recipient management, estimates, transaction confirmation, payout status and an admin dashboard for the team behind the transfers.",
    challenge:
      "Moving money across borders creates several points where users can lose confidence: identity checks, fees, exchange rates, transaction states and delivery status. Each step needs to be clear to the customer and traceable by the operations team.",
    solution:
      "I led the engineering team, shaped the Go and gRPC service architecture, worked on the React Native app, and set up the testing and delivery workflow. I also stayed close to the interface, not just the services behind it.",
    impact:
      "The result is a live mobile product with a supporting admin dashboard and a stronger foundation for reliable transfers.",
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
    number: "01",
    category: "LOGISTICS / REAL-TIME",
    title: "FoodHouse",
    subtitle: "The operational layer behind delivery",
    description:
      "FoodHouse is a foodstuff delivery product connecting buyers, vendors and riders. It brings ordering, vendor listings, delivery status, payments and operations into one flow across mobile and web.",
    challenge:
      "Orders move through several people at once: the buyer, the vendor and the rider. The system needs live status updates, delivery context, inventory awareness and payment state without leaving the operations team guessing what happens next.",
    solution:
      "I handled the architecture and most of the implementation: React Native apps, Go services, the Next.js dashboard, real-time updates, AWS infrastructure and the CI/CD setup.",
    impact:
      "People used the product to place and receive real orders. During the CIMFEST 2025 public beta, the items sold were worth more than 400,000 XAF.",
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
  omala: {
    number: "02",
    category: "FOOD / ORDER OPERATIONS",
    title: "Omala Kitchen",
    subtitle: "WhatsApp-first kitchen commerce",
    description:
      "Omala Kitchen is a food-ordering product for home kitchens. It includes a public menu, product details, checkout, order tracking, a kitchen dashboard, an operations view and a WhatsApp-assisted ordering path.",
    challenge:
      "The customer and kitchen sides need to stay connected: a customer needs to know what they ordered and where it is, while the kitchen needs a clear queue and simple status changes from pending to delivered.",
    solution:
      "I built the product from the ground up: the public ordering flow, kitchen dashboard, order status changes, delivery context and the WhatsApp-assisted path.",
    impact:
      "The product covers the full path from payment through preparation to delivery, with the customer and kitchen seeing the right information at each step. It has delivered 50+ orders, served 30+ customers and partnered with five local kitchens.",
    technologies: ["Next.js", "React", "Operations UI", "Order tracking", "WhatsApp", "Real-time status"],
    links: { android: "#", ios: "#", web: "#" },
    mockup: "/mockups/omala-kitchen-final.png",
    screenshots: [
      { src: "/omala/ordering-flow.png", alt: "Omala public mobile ordering flow", portrait: true },
      { src: "/omala/order-tracking.png", alt: "Omala customer order tracking", portrait: true },
      { src: "/omala/operations-view.jpg", alt: "Omala kitchen operations view", portrait: false },
      { src: "/omala/dashboard.jpg", alt: "Omala kitchen dashboard", portrait: false },
    ],
  },
  cassvita: {
    number: "06",
    category: "AGRICULTURE / OPERATIONS",
    title: "CassVita",
    subtitle: "A clearer view of agricultural supply chains",
    description:
      "CassVita is an operations platform for an agricultural business. It brings farmer records, purchases, field data and reporting into one place so the team can see what is happening across the supply chain.",
    challenge:
      "The business is growing and information is spread across different workflows. The product needs to make everyday work easier to follow while still adapting to changing requirements and reporting needs.",
    solution:
      "I worked across the APIs, data models, Next.js dashboards and reporting screens, translating new requirements into working product flows.",
    impact:
      "The team got a clearer way to manage farmers, purchases and the day-to-day operational picture.",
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
          <div className="portfolio-story-block"><p className="portfolio-kicker">01 / WHAT NEEDED TO WORK</p><h2>The problem to solve.</h2><p>{project.challenge}</p></div>
          <div className="portfolio-story-block"><p className="portfolio-kicker">02 / WHERE I GOT HANDS-ON</p><h2>Where I got hands-on.</h2><p>{project.solution}</p></div>
          <div className="portfolio-story-block"><p className="portfolio-kicker">03 / WHAT CAME OUT OF IT</p><h2>What the work became.</h2><p>{project.impact}</p></div>
        </div>
        <aside className="portfolio-detail-aside">
          <div><p className="portfolio-kicker">ROLE / TOOLKIT</p><div className="portfolio-tech-list">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div></div>
          <ExternalLinks project={project} />
          <a className="portfolio-detail-code-link" href="https://github.com/rouclec" target="_blank" rel="noopener noreferrer"><Github aria-hidden="true" size={16} /> GitHub <ArrowUpRight aria-hidden="true" size={16} /></a>
        </aside>
      </section>

      <section className="portfolio-shell portfolio-screenshot-section">
        <div className="portfolio-section-heading"><div><p className="portfolio-kicker">IN THE PRODUCT</p><h2 className="portfolio-section-title">A few screens from the work.</h2></div><p className="portfolio-section-copy">These are a few screens from the product.</p></div>
        <div className="portfolio-screenshot-grid">
          {project.screenshots.map((screenshot) => (
            <figure className={`portfolio-screenshot ${screenshot.portrait ? "is-portrait" : ""}`} key={screenshot.src}>
              <Image src={screenshot.src} alt={screenshot.alt} fill sizes="(max-width: 700px) 100vw, 50vw" />
              <figcaption>{screenshot.alt}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="portfolio-page-cta"><div className="portfolio-shell portfolio-cta-row"><div><p className="portfolio-kicker">NEXT STEP</p><h2 className="portfolio-cta-title">Have a product that needs to work better?</h2></div><Link className="portfolio-primary-button" href="/contact">Let&apos;s talk <ArrowUpRight aria-hidden="true" size={18} /></Link></div></section>
    </main>
  )
}
