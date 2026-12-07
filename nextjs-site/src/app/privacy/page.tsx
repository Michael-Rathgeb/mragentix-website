// DRAFT for owner review: wording below has not been approved by Mike or a legal
// reviewer yet. Keep it in sync with src/app/api/contact/route.ts (delivery provider)
// and the contact form fields in src/components/contact.tsx.
import type { Metadata } from 'next';
import PageShell from '@/components/page-shell';
import SectionHeader from '@/components/ui/section-header';

export const metadata: Metadata = {
  title: 'Privacy | MR Agentix',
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

const UPDATED = 'October 2026';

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
        <p>Only what you type or pick in the form:</p>
        <ul>
          <li>Your name, email address and, if you add it, a phone number.</li>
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
    id: 'where',
    title: 'Where it goes',
    body: (
      <p>
        When you press send, your message is delivered to MR Agentix by one of two routes: as an email sent through
        Resend (an email delivery service), or to a private webhook that drops it into the CRM and task tools used to
        follow up. Those providers process it only to deliver and store it. The site itself does not keep a copy of
        your message, and server logs record only that a message was delivered, plus your email&apos;s domain.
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
              eyebrow="// privacy"
              title={
                <>
                  Your details, <span className="text-gradient">in plain language.</span>
                </>
              }
              lede="This page covers the contact form, the only place this site asks for personal information."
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
