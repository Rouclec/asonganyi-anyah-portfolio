"use client"

import type React from "react"
import { useState } from "react"
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react"

const contactMethods = [
  { icon: Mail, label: "Email", value: "anyahasonganyi97@gmail.com", href: "mailto:anyahasonganyi97@gmail.com" },
  { icon: Phone, label: "Phone", value: "+237 650184172", href: "tel:+237650184172" },
  { icon: MapPin, label: "Location", value: "Buea, Cameroon", href: "#" },
]

const socialLinks = [
  { icon: Github, label: "GitHub", href: "https://github.com/rouclec" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/asonganyi-rouclec-1baaba21b/" },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const whatsappNumber = "237670133576"

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLoading(true)
    const builtMessage = [`Hello Asonganyi, `, ``, `Name: ${formData.name}`, `Email: ${formData.email}`, `Subject: ${formData.subject}`, ``, `Message:`, formData.message].join("\n")
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(builtMessage)}`
    const win = window.open(whatsappUrl, "_blank", "noopener,noreferrer")
    if (!win) window.location.href = whatsappUrl
    setLoading(false)
    setSubmitted(true)
    setFormData({ name: "", email: "", subject: "", message: "" })
    window.setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <main className="portfolio-page">
      <section className="portfolio-shell portfolio-page-hero">
        <p className="portfolio-kicker">CONTACT / OPEN TO THE RIGHT PROBLEM</p>
        <div className="portfolio-page-hero-grid">
          <h1 className="portfolio-page-title">Let&apos;s make something clearer.</h1>
          <p className="portfolio-page-lede">Remote engineering work, thoughtful collaborations, or a conversation about a system that needs more care. Send a note and tell me what you&apos;re working through.</p>
        </div>
      </section>

      <section className="portfolio-contact-section"><div className="portfolio-shell portfolio-contact-grid">
        <aside className="portfolio-contact-aside">
          <div><p className="portfolio-kicker">FIND ME HERE</p><div className="portfolio-contact-methods">{contactMethods.map((method) => { const Icon = method.icon; return <a href={method.href} key={method.label}><Icon aria-hidden="true" size={18} /><span><small>{method.label}</small>{method.value}</span></a> })}</div></div>
          <div><p className="portfolio-kicker">ELSEWHERE</p><div className="portfolio-social-links">{socialLinks.map((social) => { const Icon = social.icon; return <a href={social.href} target="_blank" rel="noopener noreferrer" key={social.label}><Icon aria-hidden="true" size={18} /> {social.label}<ArrowUpRight aria-hidden="true" size={15} /></a> })}</div></div>
          <div className="portfolio-availability"><span className="portfolio-availability-dot" /> Open to remote opportunities and thoughtful collaborations.</div>
        </aside>

        <div className="portfolio-contact-form-wrap">
          {submitted ? <div className="portfolio-form-success"><p className="portfolio-kicker">MESSAGE READY</p><h2>Thanks for reaching out.</h2><p>WhatsApp should have opened with your note. I&apos;ll get back to you as soon as I can.</p></div> : <form className="portfolio-contact-form" onSubmit={handleSubmit}><div className="portfolio-form-row"><label>Name<input name="name" value={formData.name} onChange={handleChange} required placeholder="Your name" /></label><label>Email<input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="you@example.com" /></label></div><label>Subject<input name="subject" value={formData.subject} onChange={handleChange} required placeholder="What are you working on?" /></label><label>Message<textarea name="message" value={formData.message} onChange={handleChange} required placeholder="A little context goes a long way." rows={7} /></label><button className="portfolio-primary-button" type="submit" disabled={loading}>{loading ? "Opening WhatsApp…" : "Send the note"}<ArrowUpRight aria-hidden="true" size={18} /></button><p className="portfolio-form-note">Your message opens in WhatsApp so we can continue the conversation there.</p></form>}
        </div>
      </div></section>
    </main>
  )
}
