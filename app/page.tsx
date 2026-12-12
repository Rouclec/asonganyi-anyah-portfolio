"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const projects: Array<{
  number: string
  category: string
  title: string
  subtitle: string
  stack: string
  mockup: string
  href: string
}> = [
  { number: "01", category: "OPERATIONS", title: "FoodHouse", subtitle: "Orders, vendors, delivery", stack: "Go · WebSockets · AWS", mockup: "/mockups/foodhouse-cross-platform-v3.png", href: "/projects/foodhouse" },
  { number: "02", category: "FOOD / ORDER OPERATIONS", title: "Omala Kitchen", subtitle: "WhatsApp-first kitchen commerce", stack: "Web · operations · WhatsApp", mockup: "/mockups/omala-kitchen-final.png", href: "/projects/omala" },
  { number: "03", category: "VOTING / EVENTS", title: "CliqVotes", subtitle: "Voting, payments, live campaigns", stack: "Realtime · MoMo · Host HQ", mockup: "/mockups/cliqvotes-cross-platform-v8-clean.png", href: "/projects/cliqvotes" },
  { number: "04", category: "PAYMENTS", title: "VsorPay", subtitle: "Cross-border transfers", stack: "Go · gRPC · reliability", mockup: "/mockups/vsorpay-cross-platform-v2.png", href: "/projects/vsorpay" },
  { number: "05", category: "OFFLINE-FIRST", title: "Itamba", subtitle: "Legal research anywhere", stack: "Sync · mobile · web", mockup: "/mockups/itamba-cross-platform-v2.png", href: "/projects/itamba" },
  { number: "06", category: "AGRICULTURE / OPERATIONS", title: "CassVita", subtitle: "Data and field operations", stack: "Node · MongoDB · dashboards", mockup: "/mockups/cassvita-dashboard-studio.png", href: "/projects/cassvita" },
]

function ProjectVisual({ project }: { project: (typeof projects)[number] }) {
  return (
    <div className={`portfolio-visual portfolio-visual-${project.title.toLowerCase()}`} aria-hidden="true">
      <Image src={project.mockup} alt="" fill sizes="(max-width: 768px) 90vw, 32rem" className="portfolio-generated-mockup" />
    </div>
  )
}

function CountUp({ value, prefix = "", suffix = "", startAt = 0 }: { value: number; prefix?: string; suffix?: string; startAt?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [started, setStarted] = useState(false)
  const [current, setCurrent] = useState(startAt)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrent(value)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setStarted(true)
        observer.disconnect()
      }
    }, { threshold: 0.5 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [value])

  useEffect(() => {
    if (!started) return
    const duration = 900
    const startTime = performance.now()
    let animationFrame = 0
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCurrent(Math.round(startAt + (value - startAt) * eased))
      if (progress < 1) animationFrame = requestAnimationFrame(tick)
    }
    animationFrame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(animationFrame)
  }, [started, startAt, value])

  return <span ref={ref}>{prefix}{new Intl.NumberFormat("en-US").format(current)}{suffix}</span>
}

export default function Home() {
  const carouselRef = useRef<HTMLDivElement>(null)
  const isCarouselPaused = useRef(false)
  const getCarouselStep = () => carouselRef.current?.querySelector<HTMLElement>(".portfolio-card")?.getBoundingClientRect().width ?? 360
  const moveCarousel = (direction: "prev" | "next") => carouselRef.current?.scrollBy({ left: direction === "next" ? getCarouselStep() : -getCarouselStep(), behavior: "smooth" })

  useEffect(() => {
    const carousel = carouselRef.current
    if (!carousel || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const interval = window.setInterval(() => {
      if (isCarouselPaused.current) return
      const maxScroll = carousel.scrollWidth - carousel.clientWidth
      const nextScroll = carousel.scrollLeft + (carousel.querySelector<HTMLElement>(".portfolio-card")?.getBoundingClientRect().width ?? 360)
      carousel.scrollTo({ left: nextScroll >= maxScroll - 8 ? 0 : nextScroll, behavior: "smooth" })
    }, 8000)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <div className="portfolio-home">
      <section className="portfolio-shell portfolio-hero">
        <div className="portfolio-kicker">BACKEND / PLATFORM / ENGINEERING MANAGEMENT</div>
        <div className="portfolio-hero-grid">
          <div>
            <h1 className="portfolio-title">I build systems<br />people can trust.</h1>
            <p className="portfolio-lede">Backend systems, platform work, AI features, and the judgment required to make software useful in the real world.</p>
            <a className="portfolio-primary-button" href="#work">Explore the work <ArrowDown aria-hidden="true" className="h-4 w-4" /></a>
          </div>
          <div className="portfolio-portrait-wrap">
            <div className="portfolio-portrait-frame">
              <Image src="/profile.jpg" alt="Portrait of Asonganyi Anyah" fill priority sizes="(max-width: 768px) 70vw, 300px" className="portfolio-portrait" />
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="portfolio-section portfolio-work-section">
        <div className="portfolio-shell">
          <div className="portfolio-section-heading">
            <div>
              <h2 className="portfolio-section-title">Work I&apos;ve helped ship.</h2>
            </div>
          </div>
          <div
            className="portfolio-carousel-stage"
            onMouseEnter={() => { isCarouselPaused.current = true }}
            onMouseLeave={() => { isCarouselPaused.current = false }}
          >
            <div ref={carouselRef} className="portfolio-carousel" role="list" aria-label="Selected work">
              {projects.map((project) => (
                <article key={project.title} className="portfolio-card" role="listitem">
                  <Link href={project.href} className="portfolio-card-link">
                    <div className="portfolio-card-media"><ProjectVisual project={project} /></div>
                    <div className="portfolio-card-body">
                      <p className="portfolio-card-category">{project.number} / {project.category}</p>
                      <h3 className="portfolio-card-title">{project.title}</h3>
                      <p className="portfolio-card-subtitle">{project.subtitle}</p>
                      <div className="portfolio-card-footer"><span>{project.stack}</span><span className="portfolio-card-icon"><ArrowUpRight aria-hidden="true" className="portfolio-card-icon-diagonal h-4 w-4" /><ArrowRight aria-hidden="true" className="portfolio-card-icon-right h-4 w-4" /></span></div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
            <div className="portfolio-carousel-controls portfolio-carousel-controls-overlay">
              <button type="button" onClick={() => moveCarousel("prev")} aria-label="Previous project" className="portfolio-arrow-button"><ChevronLeft aria-hidden="true" className="h-6 w-6" /></button>
              <button type="button" onClick={() => moveCarousel("next")} aria-label="Next project" className="portfolio-arrow-button"><ChevronRight aria-hidden="true" className="h-6 w-6" /></button>
            </div>
          </div>
        </div>
      </section>

      <section className="portfolio-shell portfolio-section portfolio-metrics-section">
        <h2 className="portfolio-section-title">A few numbers that mean something.</h2>
        <p className="portfolio-section-copy">A few signals from the work so far.</p>
        <div className="portfolio-metrics-grid">
          <div className="portfolio-metric"><strong><CountUp value={8000} suffix="+" /></strong><span>HOURS BUILDING SOFTWARE</span></div>
          <div className="portfolio-metric"><strong><CountUp value={6} /></strong><span>FEATURED PLATFORMS</span></div>
          <div className="portfolio-metric"><strong><CountUp value={5} prefix="4–" startAt={4} /></strong><span>ENGINEERS GUIDED</span></div>
          <div className="portfolio-metric"><strong><CountUp value={3} /></strong><span>FOCUS AREAS</span></div>
        </div>
      </section>

      <section className="portfolio-shell portfolio-cta-section">
        <p className="portfolio-kicker">REMOTE WORK / THOUGHTFUL SYSTEMS / HARD PROBLEMS</p>
        <div className="portfolio-cta-row"><h2 className="portfolio-cta-title">Let&apos;s build something useful.</h2><Link href="/contact" className="portfolio-primary-button">Get in touch <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></Link></div>
      </section>
    </div>
  )
}
