// Keep this notice in sync with the contact form and its delivery providers.
import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/page-shell';
import SectionHeader from '@/components/ui/section-header';

export const metadata: Metadata = {
  title: 'Privacy Policy | MR Agentix',
  description:
    'What the MR Agentix contact form collects, why, where it goes, how long it is kept, and how to have it deleted.',
  alternates: { canonical: '/privacy' },
  openGraph: {
    title: 'Privacy | MR Agentix',
    description: 'A plain-language notice for the MR Agentix contact form.',
    url: 'https://mragentix.ai/privacy',
    type: 'website',
  },
};

const UPDATED = 'December 2026';

interface Block {
  id: string;
  title: string;
  body: React.ReactNode;
}

const BLOCKS: Block[] = [
  {
    id: 'collect',
    title: 'What the contact form collects',
    body: (
      <>
        <p>When you submit an inquiry, we collect:</p>
        <ul>
          <li>Your name, email address and, if you add it, a phone number.</li>
          <li>Whether you requested texts. If you did, we record the number, time, form source and consent wording.</li>
          <li>The services you are interested in and the tools you already use.</li>
          <li>Anything you write about your project, such as a site or app URL for the automation, or a description of the task.</li>
        </ul>
        <p>
          To stop spam, the server briefly uses your IP address to limit how many messages can be sent in a short
          time. It is held in memory only and is not stored with your message.
        </p>
      </>
    ),
  },
  {
    id: 'why',
    title: 'Why',
    body: (
      <p>
        To read your request and reply to it, usually to set up a discovery call. It is not used for a mailing list, not
        sold, and not shared for advertising.
      </p>
    ),
  },
  {
    id: 'sms',
    title: 'Mobile numbers and SMS consent',
    body: (
      <>
        <p>
          Giving us a phone number is not consent to text you. If you check the optional SMS box, MR Agentix LLC
          may text you about your inquiry, discovery call scheduling and appointment reminders. Reply STOP to opt out
          or HELP for help. See the <Link className="text-[var(--accent)] underline" href="/terms#sms">SMS terms</Link>.
        </p>
        <p>
          We do not sell mobile information or share it with third parties or affiliates for marketing or promotional
          purposes. Text messaging opt-in data and consent are not shared with third parties except service providers
          needed to operate the messaging program, such as our messaging platform and carriers.
        </p>
      </>
    ),
  },
  {
    id: 'where',
    title: 'Where it goes',
    body: (
      <p>
        We send your request to our CRM and notify our team by email through Resend or a private webhook.
        If you see a booking calendar, we pass your name, email and a lead reference to Cal.com to help you book.
        Our service providers process these details to support your request. The website itself does not keep a
        separate copy. Delivery logs include the provider, response status and email domain, not the message body.
      </p>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies and analytics',
    body: (
      <p>
        The site does not set tracking cookies and does not run third-party analytics. If that changes, this page will
        be updated first, and form contents will never be sent to an analytics tool.
      </p>
    ),
  },
  {
    id: 'retention',
    title: 'How long it is kept',
    body: (
      <p>
        For as long as it takes to answer you. If we end up working together, it stays with the project records for the
        length of the engagement. If not, it is deleted within 12 months of the last contact, or sooner if you ask.
        We may retain consent and opt-out records separately as needed to document your choices and prevent unwanted texts.
      </p>
    ),
  },
  {
    id: 'delete',
    title: 'Seeing or deleting your data',
    body: (
      <p>
        Email{' '}
        <a className="text-[var(--accent)]" href="mailto:hello@mragentix.ai?subject=Privacy%20request">
          hello@mragentix.ai
        </a>{' '}
        from the address you used and say what you want: a copy of what you sent, a correction, or deletion. You will get
        a reply within 30 days, usually much sooner.
      </p>
    ),
  },
  {
    id: 'who',
    title: 'Who is responsible',
    body: <p>MR Agentix LLC, St. Louis, Missouri. Contact: hello@mragentix.ai.</p>,
  },
];

export default function PrivacyPage() {
  return (
    <PageShell>
      <main>
        <section className="section">
          <div className="container max-w-3xl">
            <SectionHeader
              eyebrow="// privacy policy"
              title={
                <>
                  Your details, <span className="text-gradient">in plain language.</span>
                </>
              }
              lede="How MR Agentix LLC handles contact requests, scheduling and optional text messages."
            />

            <div className="space-y-10">
              {BLOCKS.map((block) => (
                <section key={block.id} id={block.id} aria-labelledby={`${block.id}-title`}>
                  <h2
                    id={`${block.id}-title`}
                    className="text-lg md:text-xl font-semibold text-[var(--text-primary)] mb-3"
                  >
                    {block.title}
                  </h2>
                  <div className="space-y-3 text-sm md:text-base text-[var(--text-secondary)] leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1">
                    {block.body}
                  </div>
                </section>
              ))}
            </div>

            <p className="mt-12 text-xs font-[var(--font-mono)] text-[var(--text-muted)]">
              {`// last updated ${UPDATED}`}
            </p>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
