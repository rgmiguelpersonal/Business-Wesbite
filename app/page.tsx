import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Ticker from "@/components/Ticker";
import SectionLabel from "@/components/SectionLabel";
import Annotation from "@/components/Annotation";
import CTAButton from "@/components/CTAButton";
import LabNote from "@/components/LabNote";
import Stamp from "@/components/Stamp";
import ServiceCard from "@/components/ServiceCard";
import JourneyDiagram from "@/components/JourneyDiagram";
import MethodStep from "@/components/MethodStep";
import CaseFile, { CaseFileField } from "@/components/CaseFile";
import ResultCard from "@/components/ResultCard";
import {
  BOOKING_URL,
  services,
  outcomes,
  methodSteps,
  qualificationGood,
  qualificationBad,
  stackPieces,
} from "@/lib/content";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-cherry focus:px-4 focus:py-2 focus:text-cream"
      >
        Skip to content
      </a>

      <div id="top">
        <Nav />
      </div>

      <main id="main">
        {/* HERO */}
        <section className="bg-grid-paper relative overflow-hidden px-5 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <SectionLabel>Welcome to the Lab</SectionLabel>

              <h1 className="mt-6 text-[2.75rem] leading-[1.05] tracking-tight sm:text-6xl">
                <span className="font-sans font-extrabold text-espresso">
                  The science behind
                </span>
                <br />
                <span className="font-serif italic text-cherry">better conversions.</span>
              </h1>

              <Annotation className="mt-4" rotate="left">
                because vibes are not a KPI.
              </Annotation>

              <p className="mt-6 max-w-lg text-lg leading-relaxed text-espresso/85">
                We build lifecycle, retention, email, SMS, automation, and customer
                journey systems designed to turn more of the audience you already have
                into customers, repeat buyers, and revenue.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <CTAButton href={BOOKING_URL}>Book a Discovery Call</CTAButton>
                <CTAButton href="#method" variant="secondary">
                  See Our Method
                </CTAButton>
              </div>

              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-espresso/60">
                Strategy • Email • SMS • Automation • Retention • Conversion
              </p>
            </div>

            {/* Hero visual: strategist's desk, translated to editorial cards */}
            <div className="relative mx-auto grid w-full max-w-md grid-cols-2 gap-4 sm:gap-5">
              <div className="col-span-2 rotate-[-1.5deg] rounded-2xl border border-espresso/15 bg-cream px-5 py-4 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-espresso/60">
                  Email
                </p>
                <p className="mt-1 font-serif text-lg text-espresso">
                  &ldquo;Your cart called. It has a point.&rdquo;
                </p>
                <p className="mt-1 text-xs text-espresso/60">Open rate 47% · Flow: Win-back</p>
              </div>

              <div className="rotate-[2deg] rounded-2xl rounded-bl-sm bg-pistachio px-4 py-3 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-espresso/60">
                  SMS
                </p>
                <p className="mt-1 text-sm font-medium text-espresso">
                  your fave is back 👀 tap to shop
                </p>
              </div>

              <div className="rotate-[-2deg] rounded-2xl bg-cherry px-4 py-3 text-cream shadow-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-cream/90">
                  Result
                </p>
                <p className="mt-1 font-serif text-2xl">~₱200K</p>
                <p className="text-[11px] text-cream/90">launch week*</p>
              </div>

              <div className="col-span-2 flex items-end justify-between rounded-2xl border border-espresso/15 bg-blue px-5 py-4 shadow-sm">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-espresso/60">
                    Conversion
                  </p>
                  <p className="mt-1 font-serif text-lg text-espresso">trending up ↑</p>
                </div>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 40"
                  className="h-10 w-24 text-espresso/70"
                >
                  <polyline
                    points="0,35 20,28 40,30 60,15 80,18 100,4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <p className="font-hand col-span-2 mt-1 rotate-1 text-center text-xl text-espresso/70">
                look here ↑ that&apos;s a customer journey, working.
              </p>
            </div>
          </div>
        </section>

        <Ticker />

        {/* PROBLEM */}
        <section className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="font-sans text-3xl font-extrabold text-espresso sm:text-4xl">
              Your marketing probably does not need more stuff.
            </h2>
            <p className="mt-3 font-serif text-3xl italic text-cherry sm:text-4xl">
              It needs to work together.
            </p>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-espresso/80">
              Most businesses we meet already have most of the pieces. What they don&apos;t
              have is a system where those pieces talk to each other.
            </p>
          </div>

          <div className="mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-3">
            {stackPieces.map((piece) => (
              <span
                key={piece}
                className="rounded-full border border-espresso/15 bg-cream px-4 py-2 text-sm font-semibold text-espresso/80"
              >
                {piece}
              </span>
            ))}
          </div>

          <p className="mx-auto mt-8 max-w-lg text-center text-base font-medium text-espresso/70">
            Right now, they run separately. We connect them into one customer journey.
          </p>

          <div className="mx-auto mt-8 max-w-2xl text-center">
            <Annotation rotate="right" className="inline-block">
              email + SMS should probably know each other.
            </Annotation>
          </div>
        </section>

        {/* CUSTOMER JOURNEY */}
        <section className="bg-cream-deep px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <SectionLabel>The customer journey</SectionLabel>
            <h2 className="mt-5 font-serif text-4xl italic text-espresso sm:text-5xl">
              One path. Every channel on it.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-espresso/75">
              Attention gets someone&apos;s notice. Retention keeps their business. Everything
              in between is where most of the revenue quietly gets lost.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-5xl">
            <JourneyDiagram />
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <SectionLabel>Inside the lab</SectionLabel>
            <h2 className="mt-5 font-sans text-3xl font-extrabold text-espresso sm:text-4xl">
              What we actually work on.
            </h2>
          </div>

          <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.name} {...service} />
            ))}
          </div>
        </section>

        {/* OUTCOMES */}
        <section className="bg-espresso px-5 py-20 text-cream sm:px-8 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <SectionLabel tone="dark">
              What you&apos;re actually buying
            </SectionLabel>
            <h2 className="mt-5 font-serif text-4xl italic sm:text-5xl">
              Not testing. Outcomes.
            </h2>
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-3">
            {outcomes.map((outcome) => (
              <div
                key={outcome.title}
                className="rounded-3xl border border-cream/15 bg-cream/5 p-7"
              >
                <h3 className="font-serif text-2xl">{outcome.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/80">{outcome.copy}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CASE STUDIES */}
        <section id="results" className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <SectionLabel>Lab results</SectionLabel>
            <h2 className="mt-5 font-sans text-3xl font-extrabold text-espresso sm:text-4xl">
              The part where the numbers get interesting.
            </h2>
          </div>

          <div className="mx-auto mt-12 flex max-w-5xl flex-col gap-10">
            <CaseFile
              fileNumber="#001"
              title="Maker Studio Launch"
              accent="pink"
              annotation="existing customers matter. a lot."
            >
              <div className="flex flex-col gap-6">
                <CaseFileField label="Challenge">
                  A new digital tool preparing for its first public launch.
                </CaseFileField>
                <CaseFileField label="Finding">
                  Demand needed to begin building before launch day, not on it.
                </CaseFileField>
                <CaseFileField label="Strategy">
                  Email → YouTube → Product Awareness → Waitlist → Launch → Purchase
                </CaseFileField>
                <CaseFileField label="Contribution">
                  Proposed and helped execute the pre-launch waitlist and lifecycle
                  strategy across email and content.
                </CaseFileField>
              </div>

              <div className="flex flex-col gap-4">
                <ResultCard
                  value={200000}
                  prefix="~₱"
                  caption="generated during launch week"
                  attribution="Strategy contributed to the overall launch result. Revenue should not be presented as solely attributable to A/Bsolutely Labs."
                />
                <LabNote>Majority of sales came from retention revenue.</LabNote>
              </div>
            </CaseFile>

            <CaseFile
              fileNumber="#002"
              title="Low-Ticket → High-Ticket Funnel"
              accent="blue"
              annotation="the ascension path held. that's the finding."
            >
              <div className="flex flex-col gap-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-espresso/75">
                  The path
                </p>
                <ol className="flex flex-col gap-2">
                  {[
                    "Low-ticket buyer",
                    "Customer experience",
                    "Follow-up",
                    "High-ticket conversion",
                  ].map((step, i, arr) => (
                    <li key={step} className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-espresso bg-cream text-xs font-bold text-espresso">
                        {i + 1}
                      </span>
                      <span className="font-serif text-lg text-espresso">{step}</span>
                      {i < arr.length - 1 && (
                        <span aria-hidden="true" className="ml-auto text-espresso/40">
                          ↓
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="flex flex-col gap-4">
                <Stamp variant="circle">Proof of concept</Stamp>
                <ul className="flex flex-col gap-2 text-sm leading-relaxed text-espresso/80">
                  <li>✓ Exceeded the original initial-purchaser benchmark</li>
                  <li>✓ Demonstrated real buying intent, not just interest</li>
                  <li>✓ Produced a validated high-ticket ascension path</li>
                  <li>△ Technical platform issues affected clean measurement</li>
                  <li>△ Optimization window was compressed</li>
                </ul>
                <LabNote>
                  A validated ascension path, not a failed campaign. The next iteration
                  starts from a clean measurement setup.
                </LabNote>
              </div>
            </CaseFile>
          </div>
        </section>

        {/* METHOD */}
        <section id="method" className="bg-cream-deep px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <SectionLabel>Our method</SectionLabel>
            <h2 className="mt-5 font-serif text-4xl italic text-espresso sm:text-5xl">
              No crystal balls. Just better information.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-espresso/75">
              We do not guess. We diagnose, build, measure, and improve.
            </p>
          </div>

          <div className="mx-auto mt-14 max-w-2xl">
            {methodSteps.map((step, i) => (
              <MethodStep key={step.number} {...step} isLast={i === methodSteps.length - 1} />
            ))}
          </div>

          <div className="mx-auto mt-4 max-w-2xl text-center">
            <Annotation rotate="left" className="inline-block">
              then we do it again, but smarter.
            </Annotation>
          </div>
        </section>

        {/* OFFER / PARTNERSHIP */}
        <section className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <SectionLabel>Work with the lab</SectionLabel>
              <h2 className="mt-5 font-serif text-4xl italic text-espresso sm:text-5xl">
                Lifecycle Revenue Partnership
              </h2>
              <p className="mt-5 text-base leading-relaxed text-espresso/80">
                This is a strategic engagement, not hourly marketing support. We take
                ownership of your lifecycle infrastructure: strategy, implementation,
                automation, retention, and ongoing measurement.
              </p>
              <p className="mt-4 text-base leading-relaxed text-espresso/80">
                The current engagement is a{" "}
                <span className="font-semibold text-cherry">6-month strategic partnership</span>
                {" "}— enough time to properly Diagnose, Build, Launch, Measure, and Optimize.
                This isn&apos;t six months of experimenting. It&apos;s six months of continuous,
                compounding improvement.
              </p>
              <div className="mt-8">
                <CTAButton href={BOOKING_URL}>Book a Discovery Call</CTAButton>
              </div>
            </div>

            <div className="rounded-[2rem] border border-espresso/15 bg-butter/50 p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-espresso/75">
                What&apos;s included
              </p>
              <ul className="mt-4 flex flex-col gap-3 text-[15px] leading-relaxed text-espresso/85">
                <li>Strategic ownership of your lifecycle &amp; channel plan</li>
                <li>Omnichannel strategy across email, SMS, and content</li>
                <li>Automation build-out and maintenance</li>
                <li>Retention and reactivation systems</li>
                <li>Customer journey mapping and optimization</li>
                <li>Ongoing measurement and reporting</li>
              </ul>
              <p className="font-hand mt-6 -rotate-1 text-xl text-cherry">
                the lab coat is metaphorical. the strategy is not.
              </p>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="bg-espresso px-5 py-20 text-cream sm:px-8 sm:py-28">
          <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <SectionLabel tone="dark">
                Behind the lab
              </SectionLabel>
              <h2 className="mt-5 font-serif text-4xl italic sm:text-5xl">
                I got tired of treating marketing like a to-do list.
              </h2>
            </div>

            <div className="flex flex-col gap-4 text-base leading-relaxed text-cream/85">
              <p>
                I started in email marketing, but the work quickly became bigger than
                writing emails.
              </p>
              <p>
                I kept asking what happened before the email, what happened after the
                click, why one segment bought while another did not, where the automation
                broke, and how every channel could work together.
              </p>
              <p>
                Eventually, I realized I was not just writing the message. I was
                designing the journey behind the sale.
              </p>
              <p className="font-semibold text-cream">
                A/Bsolutely Labs was built around that idea.
              </p>
            </div>
          </div>
        </section>

        {/* QUALIFICATION */}
        <section className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <SectionLabel>Are we a match?</SectionLabel>
            <h2 className="mt-5 font-serif text-4xl italic text-espresso sm:text-5xl">
              Let&apos;s check the chemistry.
            </h2>
          </div>

          <div className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-2">
            <div className="rounded-3xl border border-pistachio-deep bg-pistachio/30 p-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-espresso/75">
                Good fit
              </p>
              <ul className="mt-4 flex flex-col gap-2.5 text-[15px] text-espresso/85">
                {qualificationGood.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-0.5 text-espresso">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-espresso/15 bg-cream-deep p-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-espresso/75">
                Probably not
              </p>
              <ul className="mt-4 flex flex-col gap-2.5 text-[15px] text-espresso/85">
                {qualificationBad.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-0.5 text-espresso/50">
                      ×
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="bg-grid-paper px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-sans text-3xl font-extrabold text-espresso sm:text-4xl">
              Your customers already left the clues.
            </h2>
            <p className="mt-2 font-serif text-4xl italic text-cherry sm:text-5xl">
              Let&apos;s find them.
            </p>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-espresso/80">
              Somewhere between the first click and the next purchase, your customers are
              telling you exactly what is working, what is not, and where the opportunity
              is. We help you find it.
            </p>
            <div className="mt-8 flex justify-center">
              <CTAButton href={BOOKING_URL}>Book a Discovery Call</CTAButton>
            </div>

            <div className="mt-10 border-t border-espresso/10 pt-8">
              <p className="font-serif text-2xl text-espresso">A/Bsolutely Labs</p>
              <p className="mt-1 text-sm text-espresso/70">
                The science behind better conversions.
              </p>
              <p className="font-hand mt-3 -rotate-1 text-xl text-cherry">
                &ldquo;the lab is ours. the results are yours.&rdquo;
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
