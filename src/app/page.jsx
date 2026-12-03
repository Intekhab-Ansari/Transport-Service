import React from 'react';
import Link from 'next/link';
import { 
  Truck, 
  Phone, 
  MessageCircle, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  CheckCircle2, 
  ArrowRight, 
  ChevronRight, 
  Navigation,
  PackageCheck,
  Building2,
  ShieldAlert,
  Zap,
  Users,
  Wrench
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/transportData';
import { FLEET_VEHICLES } from '../data/fleetData';
import FareCalculator from '../components/FareCalculator';
import FleetCard from '../components/FleetCard';
import Testimonials from '../components/Testimonials';
import FaqAccordion from '../components/FaqAccordion';

export const metadata = {
  title: 'Transport Near Mumbai | Vanguard Roadways & Tempo Logistics | Call +91 98765 43210',
  description:
    'Need reliable transport near Mumbai? Book Tata Ace, Bolero Pickup & 14ft-32ft container trucks 24/7 in Mumbai, Navi Mumbai, Thane & Bhiwandi. Call +91 98765 43210 or WhatsApp for instant fares & live GPS tracking.',
  alternates: {
    canonical: 'https://transport-service-india.vercel.app/',
  },
  openGraph: {
    title: 'Transport Near Mumbai | Vanguard Logistics (+91 98765 43210)',
    description:
      'Direct fleet tempo & truck transport across Mumbai (Andheri, BKC, Vashi, Thane, Bhiwandi) & Pan-India. Call +91 98765 43210 for instant fares & live GPS.',
    url: 'https://transport-service-india.vercel.app/',
    images: ['/og-image.png'],
  },
};

export default function HomePage() {
  const whatsappUrl = `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${BUSINESS_CONFIG.brandName}, I want to book a tempo/truck. Please share rates.`
  )}`;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: BUSINESS_CONFIG.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  return (
    <div className="home-wrapper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 1. HERO SECTION */}
      <section className="hero-section-photo">
        <div 
          className="hero-photo-bg" 
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1920&q=80')`
          }}
        >
          <div className="hero-photo-scrim"></div>
        </div>

        <div className="container hero-photo-container">
          <div className="hero-photo-content">
            <div className="hero-pill-badge">
              <Truck size={14} />
              <span>DIRECT FLEET OWNERS • MUMBAI, MMR & ALL INDIA TRANSPORT</span>
            </div>

            <h1 className="hero-headline-compact">
              MUMBAI & ALL INDIA TEMPO & TRUCK TRANSPORT. <span className="highlight-orange">ON TIME, EVERY TRIP.</span>
            </h1>

            <p className="hero-subline-compact">
              Direct Tata Ace, Bolero Pickup & 14ft–32ft container trucks across Mumbai, Navi Mumbai, Thane & Pan-India. Instant fares, zero middlemen.
            </p>

            <div className="hero-photo-ctas">
              <a
                href={`tel:${BUSINESS_CONFIG.phonePrimary.replace(/\s+/g, '')}`}
                className="btn btn-primary"
                aria-label="Call Vanguard Logistics Mumbai Dispatch"
              >
                <Phone size={17} />
                <span>Call Dispatch: {BUSINESS_CONFIG.phonePrimary}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                aria-label="Get instant WhatsApp freight quote in Mumbai"
              >
                <MessageCircle size={17} />
                <span>WhatsApp Quote</span>
              </a>
            </div>
          </div>

          {/* Docked Horizontal Instant Fare Calculation Bar */}
          <div className="hero-docked-calc">
            <FareCalculator variant="compact-bar" />
          </div>
        </div>
      </section>

      {/* 2. TRUST STATS STRIP */}
      <section className="trust-strip">
        <div className="container">
          <div className="trust-grid">
            {BUSINESS_CONFIG.stats.map((st, idx) => (
              <div key={idx} className="trust-card">
                <div className="trust-num">{st.value}</div>
                <div className="trust-label">{st.label}</div>
                <div className="trust-sub">{st.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SERVICES OVERVIEW */}
      <section className="section-py section-light" id="services-overview">
        <div className="container">
          <div className="section-header">
            <span className="section-tag-light">OUR SERVICES</span>
            <h2 className="section-title-light">SIMPLE, RELIABLE TRANSPORT</h2>
            <p className="section-subtitle-light">
              Right vehicle, verified driver, and upfront fare — from local shifting to pan-India cargo.
            </p>
          </div>

          <div className="services-light-grid">
            {BUSINESS_CONFIG.services.map((svc) => (
              <div key={svc.id} className="card-light">
                <div className="card-light-top">
                  <div className="service-icon-box">
                    <Truck size={22} />
                  </div>
                  <span className="badge-light-tag">Direct Fleet</span>
                </div>

                <h3 className="card-light-title">{svc.title}</h3>
                <p className="card-light-tagline">{svc.tagline}</p>

                <ul className="card-light-list">
                  {svc.features.slice(0, 2).map((feat, i) => (
                    <li key={i}>
                      <CheckCircle2 size={14} color="var(--accent-orange)" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="card-light-footer">
                  <span className="card-light-price">{svc.priceGuide.split('•')[0]}</span>
                  <Link
                    href="/services"
                    className="card-light-btn"
                  >
                    <span>Explore</span>
                    <ChevronRight size={15} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FLEET SECTION */}
      <section className="section-py section-dark" id="fleet-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">OUR FLEET</span>
            <h2 className="section-title">CHOOSE YOUR VEHICLE</h2>
            <p className="section-subtitle">
              65+ company-owned tempos & trucks ready for 30-minute dispatch across Mumbai.
            </p>
          </div>

          <FleetCard />
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="section-py section-light">
        <div className="container">
          <div className="why-us-grid">
            <div className="why-us-visual">
              <div className="visual-image-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80" 
                  alt="Vanguard Logistics Warehousing & Direct Commercial Fleet"
                  className="why-us-img"
                  loading="lazy"
                />
                <div className="visual-tag-card">
                  <ShieldCheck size={28} color="var(--accent-green)" />
                  <div>
                    <div style={{ fontWeight: '800', fontSize: '1.1rem', color: '#0f172a' }}>100% Direct Fleet</div>
                    <div style={{ fontSize: '0.78rem', color: '#64748b' }}>Zero broker commissions</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="why-us-info">
              <span className="section-tag-light">THE VANGUARD DIFFERENCE</span>
              <h2 className="section-title-light">NO BROKERS. NO SURPRISES.</h2>
              <p className="section-subtitle-light" style={{ marginBottom: '1.5rem' }}>
                We own our trucks and employ our drivers — giving you guaranteed pickup, fixed rates, and GST billing.
              </p>

              <div className="comparison-table-wrap">
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Guarantee</th>
                      <th className="th-vanguard">Vanguard Roadways</th>
                      <th className="th-aggregator">Booking Apps</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Fleet</td>
                      <td className="td-highlight"><CheckCircle2 size={16} /> 65+ Owned Vehicles</td>
                      <td className="td-muted">Unverified third-party</td>
                    </tr>
                    <tr>
                      <td>Pickup</td>
                      <td className="td-highlight"><CheckCircle2 size={16} /> 0% Cancellation</td>
                      <td className="td-muted">Last-minute cancels</td>
                    </tr>
                    <tr>
                      <td>Pricing</td>
                      <td className="td-highlight"><CheckCircle2 size={16} /> Fixed Upfront Fare</td>
                      <td className="td-muted">Surge & hidden fees</td>
                    </tr>
                    <tr>
                      <td>Support</td>
                      <td className="td-highlight"><CheckCircle2 size={16} /> 24/7 Direct Phone</td>
                      <td className="td-muted">Chatbot queues</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. MUMBAI HUBS & REVIEWS */}
      <section className="section-py section-dark">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">LOCAL COVERAGE</span>
            <h2 className="section-title">FAST PICKUP ACROSS MUMBAI & MMR</h2>
            <p className="section-subtitle">
              Vehicles stationed in Vashi, Andheri, Bhiwandi & Thane reach you in 30–45 minutes.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.25rem',
            marginBottom: '3.5rem'
          }}>
            {(BUSINESS_CONFIG.mumbaiServiceZones || []).map((zone, idx) => (
              <div key={idx} className="corridor-card" style={{ padding: '1.35rem' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontWeight: '700',
                  fontSize: '1rem',
                  color: '#ffffff',
                  marginBottom: '0.85rem'
                }}>
                  <MapPin size={18} color="var(--accent-orange)" />
                  <span>{zone.region}</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {zone.areas.slice(0, 5).map((area, i) => (
                    <span key={i} style={{
                      fontSize: '0.75rem',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: '#cbd5e1',
                      padding: '0.25rem 0.55rem',
                      borderRadius: '4px',
                      fontWeight: '500'
                    }}>
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Testimonials */}
          <div className="section-header">
            <span className="section-tag">CLIENT TRUST</span>
            <h2 className="section-title">TRUSTED BY BUSINESSES & FAMILIES</h2>
          </div>
          <Testimonials />
        </div>
      </section>

      {/* 7. FAQ ACCORDION */}
      <section className="section-py section-light">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag-light">QUICK ANSWERS</span>
            <h2 className="section-title-light">FREQUENTLY ASKED QUESTIONS</h2>
          </div>

          <FaqAccordion />
        </div>
      </section>

      {/* 9. CALL TO ACTION BANNER */}
      <section className="section-py-sm section-asphalt">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-banner-content">
              <span className="badge badge-yellow" style={{ width: 'fit-content' }}>
                URGENT DISPATCH DESK
              </span>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', color: '#ffffff' }}>
                NEED A TEMPO OR TRUCK ON THE ROAD TODAY?
              </h2>
              <p style={{ color: '#cbd5e1', fontSize: '0.95rem' }}>
                Our nearest vehicle in your zone is ready for dispatch within 30 minutes. Fixed rates, zero cancellations.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '0.35rem' }}>
                <a
                  href={`tel:${BUSINESS_CONFIG.phonePrimary.replace(/\s+/g, '')}`}
                  className="btn btn-primary btn-sm"
                >
                  <Phone size={17} />
                  <span>Call {BUSINESS_CONFIG.phonePrimary}</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-sm"
                >
                  <MessageCircle size={17} />
                  <span>WhatsApp Immediate Booking</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
