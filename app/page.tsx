import Image from "next/image";
import { AIConcierge } from "@/components/AIConcierge";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { ConsultationForm } from "@/components/ConsultationForm";
import { PortfolioSignature } from "@/components/PortfolioSignature";
import { faqs, pillars, providers, sampleReviews, treatments } from "@/data/site";

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Lumina Aesthetics home">
          <span>LA</span>
          <strong>Lumina Aesthetics</strong>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#treatments">Treatments</a>
          <a href="#results">Results</a>
          <a href="#about">About</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="nav-cta" href="#consultation">
          Book Consultation
        </a>
      </header>

      <section className="hero" id="top">
        <Image
          className="hero-image"
          src="/images/lumina-hero.png"
          alt="Modern fictional medical aesthetics clinic reception"
          fill
          sizes="100vw"
          priority
        />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <p className="demo-notice">
            Fictional demonstration website created by Backend Brilliance.
          </p>
          <p className="eyebrow">Luxury Medical Aesthetics Designed Around Natural Beauty</p>
          <h1>Confidence Begins Here.</h1>
          <p className="hero-copy">
            Personalized aesthetic treatments designed to help you look
            refreshed, natural, and confident.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#consultation">
              Book a Consultation
            </a>
            <a className="button button-secondary" href="#treatments">
              Explore Treatments
            </a>
          </div>
          <ul className="hero-trust" aria-label="Trust indicators">
            <li>Five-star patient experience sample</li>
            <li>Licensed medical professionals</li>
            <li>Personalized treatment plans</li>
            <li>Natural-looking results</li>
          </ul>
        </div>
      </section>

      <section className="trust-strip" aria-label="Lumina trust points">
        <span>Medical professionals</span>
        <span>Personalized consultations</span>
        <span>Flexible financing</span>
        <span>Evidence-informed treatments</span>
        <span>Natural-looking outcomes</span>
      </section>

      <section className="section treatments-section" id="treatments">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Featured Treatments</p>
            <h2>Refined pathways for skin, balance, and confidence.</h2>
            <p>
              Each service is framed around consultation, suitability, and
              realistic expectations instead of one-size-fits-all promises.
            </p>
          </div>
          <div className="treatment-grid">
            {treatments.map((treatment) => (
              <article className="treatment-card" key={treatment.name}>
                <h3>{treatment.name}</h3>
                <p>{treatment.description}</p>
                <div className="card-actions">
                  <a href="#consultation">Learn more</a>
                  <a href="#consultation">Consultation CTA</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section split-section" id="about">
        <div className="container split-grid">
          <div>
            <p className="eyebrow">Why Lumina</p>
            <h2>Clinical warmth with a quieter kind of luxury.</h2>
            <p>
              Lumina is written as a fictional med spa that communicates
              restraint, provider judgment, thoughtful follow-up, and
              natural-looking outcomes.
            </p>
            <div className="pillar-grid">
              {pillars.map((pillar) => (
                <article key={pillar.title}>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </article>
              ))}
            </div>
          </div>
          <figure className="image-card">
            <Image
              src="/images/lumina-treatment-room.png"
              alt="Fictional Lumina Aesthetics treatment room"
              width={1200}
              height={800}
              sizes="(max-width: 900px) 100vw, 46vw"
            />
            <figcaption>Demonstration interior image. Replace with real clinic photography.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section results-section" id="results">
        <div className="container results-grid">
          <div>
            <p className="eyebrow">Before-and-After Demonstration</p>
            <h2>Show results carefully, clearly, and ethically.</h2>
            <p>
              This comparison is fictional demonstration content. It does not
              represent a real patient, guaranteed outcome, or medical advice.
            </p>
            <p className="fine-print">
              Individual results vary. A real implementation should use properly
              consented patient imagery, compliant disclosures, and provider
              review.
            </p>
          </div>
          <BeforeAfterSlider />
        </div>
      </section>

      <section className="section providers-section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Providers</p>
            <h2>Fictional profiles that model trust-building provider content.</h2>
            <p>
              Names, credentials, and biographies are sample content for this
              portfolio demo.
            </p>
          </div>
          <div className="provider-layout">
            <figure className="image-card provider-image">
              <Image
                src="/images/lumina-provider.png"
                alt="Fictional Lumina provider portrait"
                width={1200}
                height={800}
                sizes="(max-width: 900px) 100vw, 42vw"
              />
            </figure>
            <div className="provider-list">
              {providers.map((provider) => (
                <article className="provider-card" key={provider.name}>
                  <p className="fiction-label">Fictional demonstration profile</p>
                  <h3>{provider.name}</h3>
                  <strong>{provider.credential}</strong>
                  <span>{provider.specialty}</span>
                  <p>{provider.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section reviews-section" id="reviews">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Sample Reviews</p>
            <h2>A polished testimonial pattern without pretending to be Google reviews.</h2>
            <p>
              These are fictional testimonials written to demonstrate tone,
              hierarchy, and trust-building placement.
            </p>
          </div>
          <div className="review-grid">
            {sampleReviews.map((review) => (
              <article className="review-card" key={review.quote}>
                <span aria-label="Five star sample rating">5.0 sample</span>
                <p>&quot;{review.quote}&quot;</p>
                <strong>{review.name}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="container process-grid">
          <div>
            <p className="eyebrow">Consultation Process</p>
            <h2>Simple next steps for a high-intent visitor.</h2>
          </div>
          {[
            "Request a consultation.",
            "Meet with a provider.",
            "Receive a personalized treatment plan.",
            "Begin treatment with ongoing support.",
          ].map((step, index) => (
            <article className="process-step" key={step}>
              <span>{index + 1}</span>
              <p>{step}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section financing-section">
        <div className="container financing-panel">
          <div>
            <p className="eyebrow">Financing</p>
            <h2>Flexible payment options may be available.</h2>
            <p>
              A live site could connect visitors to approved payment partners
              or internal consultation workflows. This demo does not imply
              guaranteed approval.
            </p>
          </div>
          <a className="button button-secondary" href="#consultation">
            Explore Payment Options
          </a>
        </div>
      </section>

      <section className="section consultation-section" id="consultation">
        <div className="container consultation-grid">
          <div>
            <p className="eyebrow">Lead Capture</p>
            <h2>Request a personalized consultation.</h2>
            <p>
              The form demonstrates a tasteful conversion flow for consultation
              requests, treatment interest, contact preference, and consent.
            </p>
            <div className="booking-placeholder">
              <strong>Booking widget placeholder</strong>
              <p>
                In a live build, this space could connect to scheduling,
                CRM notifications, payment links, or automations.
              </p>
            </div>
          </div>
          <ConsultationForm />
        </div>
      </section>

      <section className="section faq-section">
        <div className="container faq-grid">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2>Clear answers without individualized medical advice.</h2>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="container">
          <p className="eyebrow">Begin with a conversation</p>
          <h2>Ready to Feel Like Your Best Self?</h2>
          <p>
            Start with personalized care, conservative planning, and
            natural-looking outcomes.
          </p>
          <a className="button button-primary" href="#consultation">
            Book Your Consultation
          </a>
        </div>
      </section>

      <footer className="site-footer" id="contact">
        <div className="container footer-grid">
          <div>
            <strong className="footer-brand">Lumina Aesthetics</strong>
            <p>Luxury Medical Aesthetics Designed Around Natural Beauty</p>
            <p className="demo-disclaimer">
              This is a fictional demonstration website created by Backend
              Brilliance to showcase design and conversion-system capabilities.
            </p>
          </div>
          <div>
            <h2>Demo Contact</h2>
            <p>1420 Sage House Lane, Suite 300, Newport Beach, CA 92660</p>
            <p>(555) 014-7820</p>
            <p>hello@lumina-demo.example</p>
            <small>Fictional address, phone, and email for demonstration only.</small>
          </div>
          <div>
            <h2>Hours</h2>
            <p>Mon-Fri: 9 AM-6 PM</p>
            <p>Saturday: 10 AM-3 PM</p>
            <p>Sunday: Closed</p>
          </div>
          <div>
            <h2>Navigate</h2>
            <a href="#treatments">Treatments</a>
            <a href="#results">Results</a>
            <a href="#reviews">Reviews</a>
            <a href="#consultation">Book Consultation</a>
            <a href="#contact">Privacy Placeholder</a>
            <a href="#contact">Terms Placeholder</a>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>
            Medical and results disclaimer: this demo is not medical advice.
            Treatment suitability, risks, recovery, and outcomes require
            consultation with a licensed provider.
          </p>
          <PortfolioSignature />
        </div>
      </footer>

      <a className="mobile-booking" href="#consultation">
        Book Consultation
      </a>
      <AIConcierge />
    </main>
  );
}
