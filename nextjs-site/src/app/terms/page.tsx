import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/page-shell';
import SectionHeader from '@/components/ui/section-header';

export const metadata: Metadata = {
  title: 'Terms of Service & SMS Terms | MR Agentix',
  description: 'How MR Agentix LLC handles website inquiries, scheduling, text message preferences and support.',
  alternates: { canonical: '/terms' },
  openGraph: {
    title: 'Terms of Service & SMS Terms | MR Agentix',
    url: 'https://mragentix.ai/terms',
    type: 'website',
  },
};

export default function TermsPage() {
  return (
    <PageShell>
      <main>
        <section className="section">
          <div className="container max-w-3xl">
            <SectionHeader
              eyebrow="// terms of service"
              title={<>Website and <span className="text-gradient">SMS terms.</span></>}
              lede="MR Agentix LLC operates mragentix.ai and the optional text messaging program described below."
            />
            <div className="space-y-10 text-sm md:text-base text-[var(--text-secondary)] leading-relaxed [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-[var(--text-primary)] [&_h2]:mb-3 [&_a]:text-[var(--accent)] [&_a]:underline">
              <section>
                <h2>Using this site</h2>
                <p>
                  Use the site to ask about our services or book a discovery call. Provide accurate details you are
                  authorized to share. Do not send passwords, payment information or confidential client data through
                  the form. A request does not create a paid engagement. Project scope, fees and delivery dates are
                  agreed separately in writing.
                </p>
              </section>
              <section id="sms" className="scroll-mt-24 space-y-3">
                <h2>MR Agentix SMS program</h2>
                <p>
                  To opt in, enter your own US mobile number on the <Link href="/#contact">contact form</Link>,
                  check the optional SMS box and submit your request. Providing a phone number alone does not enroll
                  you. Consent is not a condition of purchase, booking or submitting an inquiry.
                </p>
                <p>
                  MR Agentix LLC may send automated texts to answer your inquiry, arrange a discovery call or remind
                  you about an appointment. This does not sign you up for promotions or texts from our clients.
                </p>
                <p>
                  Message frequency varies with your questions and appointments. Message and data rates may apply.
                  Check your wireless plan for details. Carriers are not liable for delayed or undelivered messages.
                </p>
              </section>
              <section className="space-y-3">
                <h2>Stopping messages and getting help</h2>
                <p>
                  Reply <strong>STOP</strong> to any text to opt out. You may receive one confirmation, then no further
                  messages unless you opt in again. To rejoin, submit a new request with the SMS box checked.
                </p>
                <p>
                  Reply <strong>HELP</strong> for assistance or email <a href="mailto:hello@mragentix.ai">hello@mragentix.ai</a>.
                  If you change or give up your number, please opt out first.
                </p>
                <p>See our <Link href="/privacy">Privacy Policy</Link> for how we handle mobile numbers and consent records.</p>
              </section>
            </div>
            <p className="mt-12 text-xs font-[var(--font-mono)] text-[var(--text-muted)]">{'// last updated December 2026'}</p>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
