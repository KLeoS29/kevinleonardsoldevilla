import React from "react"
import "./index.less"

/**
 * Renders the supplied email contact, active social links, and availability details.
 * @param {{data: object, revealClass: Function}} props
 */
export default function ContactSection({ data, revealClass }) {
  return (
    <section
      className="contact-section page-section"
      id="contact"
      aria-labelledby="contact-title"
    >
      <p className="section-index">{data.index}</p>
      <div
        className={`contact-content ${revealClass("contact-content")}`}
        data-reveal-key="contact-content"
      >
        <h2 id="contact-title">{data.title}</h2>
        <p className="contact-availability">{data.availability}</p>
        <div className="contact-details">
          <div className="contact-links">
            <a
              className="contact-email"
              href={`mailto:${data.email.address}`}
            >
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              {data.email.label} · {data.email.address}
            </a>
            {data.socials
              .filter(social => !social.isPlaceholder)
              .map(social => (
                <a
                  key={social.label}
                  className="contact-link"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.label === "LinkedIn" && (
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect width="4" height="12" x="2" y="9" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  )}
                  {social.label}
                </a>
              ))}
          </div>
          <p className="contact-placeholder-note">{data.socialPlaceholderNote}</p>
        </div>
      </div>
    </section>
  )
}
