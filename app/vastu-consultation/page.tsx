import type { Metadata } from 'next'
import Image from 'next/image'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { SectionLabel, GoldRule } from '@/components/ui/SectionLabel'
import { CTAButton } from '@/components/ui/CTAButton'
import { SOCIAL_LINKS } from '@/lib/constants/social'
import { absoluteSiteUrl } from '@/lib/constants/site'
import { BreadcrumbJsonLd, FAQSection, ServiceJsonLd } from '@/components/seo/StructuredData'
import { Building2, Factory, House, Search } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Vastu Guidance for Home & Work | TrueVedic',
  description:
    'Discuss your home or workplace layout with a Vastu consultation. Explore traditional ideas alongside comfort, safety, and your practical needs.',
  alternates: {
    canonical: absoluteSiteUrl('/vastu-consultation'),
  },
}

function PageHero() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #FAF4E8 0%, #FFFDF8 60%, #F5EADB 100%)',
        padding: 'clamp(4rem, 8vw, 6.5rem) clamp(1.5rem, 4vw, 3rem) clamp(3rem, 5vw, 4.5rem)',
        borderBottom: '1px solid rgba(184,134,11,0.15)',
      }}
    >
      <div className="mx-auto" style={{ maxWidth: '1400px' }}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7">
            <AnimatedSection>
              <SectionLabel>Vastu for home and work</SectionLabel>
              <GoldRule className="mt-3 mb-5" />
              <h1
                style={{
                  fontFamily: 'var(--font-display), Georgia, serif',
                  fontSize: 'clamp(2.25rem, 5vw, 4rem)',
                  fontWeight: 400,
                  lineHeight: 1.15,
                  color: '#1E1208',
                  marginBottom: '1.25rem',
                }}
              >
                Vastu guidance for your home or workplace
              </h1>
              <p
                style={{
                  fontFamily: 'var(--font-body), system-ui, sans-serif',
                  fontSize: 'clamp(0.9rem, 1.4vw, 1.05rem)',
                  lineHeight: 1.85,
                  color: '#5A4A36',
                  maxWidth: '560px',
                  marginBottom: '2rem',
                }}
              >
                A Vastu review looks at room layout, movement, and direction. Discuss traditional ideas and practical changes that fit the way you use your space.
              </p>
              <div className="flex flex-wrap gap-3">
                <CTAButton label="Request Vastu Consultation" size="lg" />
                {SOCIAL_LINKS.whatsapp !== '/consultation' && <CTAButton
                  label="Inquire on WhatsApp"
                  size="lg"
                  variant="whatsapp"
                  href={SOCIAL_LINKS.whatsapp}
                />}
              </div>
            </AnimatedSection>
          </div>

          <div className="lg:col-span-5">
            <div
              className="relative rounded-2xl overflow-hidden shadow-lg h-72 lg:h-96"
              style={{ border: '1px solid rgba(184,134,11,0.2)' }}
            >
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
                alt="Harmonious Vastu compliant home interior"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to top, rgba(30,18,8,0.7) 0%, transparent 60%)',
                }}
              />
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem' }}>
                  Thoughtful changes for your space
                </p>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', color: '#D4AF37' }}>
                  Ideas for layout, light, and room use
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

function VastuShastra() {
  return (
    <section style={{ background: '#FFFDF8', padding: 'var(--space-section) clamp(1.5rem, 4vw, 3rem)' }}>
      <div className="mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" style={{ maxWidth: '1400px' }}>
        
        <AnimatedSection className="lg:col-span-5">
          <SectionLabel>01 · Space Energy</SectionLabel>
          <GoldRule className="mt-3 mb-4" />
          <h2 style={{ fontFamily: 'var(--font-display), Georgia, serif', fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', fontWeight: 400, color: '#1E1208', lineHeight: 1.25, marginBottom: '0.5rem' }}>
            Review your home or workplace layout
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#B8860B', fontWeight: 600, marginBottom: '1.25rem' }}>
            Floor plan review and practical guidance
          </p>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', lineHeight: 1.8, color: '#5A4A36', marginBottom: '1.5rem' }}>
            Vastu Shastra is a traditional way to think about how a space is arranged. A review can consider the entrance, room use, light, and movement, along with comfort, safety, budget, and building rules.
          </p>

          <div className="space-y-2 mb-6">
            {[
              'North-East: often used for prayer or quiet spaces',
              'South-East: traditionally linked with the kitchen',
              'South-West: often considered for bedrooms',
              'North-West: sometimes used for guest rooms',
            ].map((v, i) => (
              <div key={i} className="flex items-center gap-2 text-xs" style={{ color: '#5A4A36' }}>
                <span style={{ color: '#B8860B', fontWeight: 'bold' }}>✓</span>
                <span>{v}</span>
              </div>
            ))}
          </div>

          <CTAButton label="Request Vastu Review" variant="ghost" />
        </AnimatedSection>

        <AnimatedSection delay={0.15} className="lg:col-span-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: 'Residential Homes & Flats',
                desc: 'Optimize living rooms, bedrooms, kitchens, and mandir directions for harmonious family living.',
                icon: House,
              },
              {
                title: 'Corporate Offices & Retail',
                desc: 'Strategic seating for founders, cash counter positioning, and entrance energy for footfall and profit.',
                icon: Building2,
              },
              {
                title: 'Factories & Industrial Units',
                desc: 'Heavy machinery placement in South/South-West, raw materials, and transformer fire zones.',
                icon: Factory,
              },
              {
                title: 'Pre-Purchase Property Audit',
                desc: 'Check Vastu suitability before buying or renting an apartment, plot, or commercial building.',
                icon: Search,
              },
            ].map((space, i) => (
              <div
                key={i}
                className="p-5 rounded-xl transition-shadow duration-150 hover:shadow-md"
                style={{
                  background: '#FFFFFF',
                  border: '1px solid rgba(184,134,11,0.15)',
                  boxShadow: '0 2px 10px rgba(30,18,8,0.03)',
                }}
              >
                <space.icon size={25} strokeWidth={1.5} color="#B8860B" className="mb-2" aria-hidden="true" />
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 500, color: '#1E1208', marginBottom: '0.25rem' }}>
                  {space.title}
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', lineHeight: 1.6, color: '#6B5B47' }}>
                  {space.desc}
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>

      </div>
    </section>
  )
}

function AnkJyotish() {
  return (
    <section style={{ background: '#F5F0E6', padding: 'var(--space-section) clamp(1.5rem, 4vw, 3rem)', borderTop: '1px solid rgba(184,134,11,0.1)' }}>
      <div className="mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" style={{ maxWidth: '1400px' }}>
        
        <AnimatedSection className="lg:col-span-6">
          <SectionLabel>02 · Vedic Numerology</SectionLabel>
          <GoldRule className="mt-3 mb-4" />
          <h2 style={{ fontFamily: 'var(--font-display), Georgia, serif', fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', fontWeight: 400, color: '#1E1208', lineHeight: 1.25, marginBottom: '0.5rem' }}>
            Numerology in the Vedic tradition
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#B8860B', fontWeight: 600, marginBottom: '1.25rem' }}>
            A traditional way of looking at names and numbers
          </p>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', lineHeight: 1.8, color: '#5A4A36', marginBottom: '1.5rem' }}>
            Some Vedic numerology traditions connect letters and birth dates with numbers. People may use this practice to reflect on names or important dates, but it cannot guarantee popularity or success.
          </p>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {['Brand Name Selection', 'Newborn Baby Names', 'Signature Correction', 'Mobile Number & Account Numbers', 'Auspicious Launch Dates'].map((item) => (
              <span
                key={item}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.68rem',
                  color: '#5A4A36',
                  background: '#FFFFFF',
                  border: '1px solid rgba(30,18,8,0.1)',
                  padding: '0.3rem 0.65rem',
                  borderRadius: '4px',
                }}
              >
                {item}
              </span>
            ))}
          </div>

          <CTAButton label="Ask about numerology" />
        </AnimatedSection>

        <AnimatedSection delay={0.15} className="lg:col-span-6">
          <div className="p-8 rounded-2xl" style={{ background: '#FFFFFF', border: '1px solid rgba(184,134,11,0.2)', boxShadow: '0 4px 24px rgba(30,18,8,0.06)' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 500, color: '#1E1208', marginBottom: '1rem' }}>
              Three terms you may hear
            </h3>
            <ul className="space-y-3">
              {[
                { title: 'Birth number (Mulank)', desc: 'A number based on the day of the month you were born, used in some numerology traditions.' },
                { title: 'Life path number (Bhagyank)', desc: 'A number based on your full date of birth, used as a prompt for reflection in this tradition.' },
                { title: 'Name number (Namank)', desc: 'A number linked to the letters in a name. Spelling changes are a personal choice, not a promise of success.' },
              ].map((n, i) => (
                <li key={i} className="p-3 rounded-lg" style={{ background: '#FAF7F0', border: '1px solid rgba(184,134,11,0.1)' }}>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 600, color: '#1E1208', marginBottom: '0.2rem' }}>
                    {n.title}
                  </p>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: '#6B5B47', lineHeight: 1.5 }}>
                    {n.desc}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </AnimatedSection>

      </div>
    </section>
  )
}

export default function SpatialHarmonicPage() {
  return (
    <main>
      <ServiceJsonLd name="Vastu consultation for home and work" description="Discuss a home or workplace layout through traditional Vastu ideas alongside comfort, accessibility, safety, and practical needs." path="/vastu-consultation" />
      <BreadcrumbJsonLd items={[{ name: 'Home', path: '/' }, { name: 'Vastu consultation', path: '/vastu-consultation' }]} />
      <PageHero />
      <VastuShastra />
      <AnkJyotish />
      <FAQSection items={[
        { question: 'Do Vastu suggestions require construction work?', answer: 'No. A discussion can start with how rooms are used, movement through the space, light, and practical constraints. Any building work should be reviewed by a qualified professional.' },
        { question: 'Can a Vastu review guarantee results?', answer: 'No. Vastu is a traditional belief practice and cannot guarantee a particular result.' },
        { question: 'Can I get advice for a rented home?', answer: 'Yes. You can discuss the layout and explore small, reversible ideas that fit your permission, budget, and daily needs.' },
      ]} />
    </main>
  )
}
