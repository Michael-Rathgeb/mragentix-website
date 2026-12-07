import { ImageResponse } from 'next/og';
import { getProject, publishedProjects } from '@/content/projects';

export const alt = 'MR Agentix case study';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Only published case studies get an image; unknown or draft slugs 404 (matches page.tsx).
export const dynamicParams = false;

export function generateStaticParams() {
  return publishedProjects().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || project.status !== 'published') return new Response('Not found', { status: 404 });
  const { title, tagline } = project;
  const stack = project.stack.slice(0, 5);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          background: 'radial-gradient(circle at 78% 30%, rgba(0,229,160,0.22), transparent 55%), #0d1117',
          color: '#e6edf3',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ display: 'flex', fontSize: 26, color: '#00e5a0', letterSpacing: 2 }}>MR AGENTIX</div>
          <div style={{ display: 'flex', fontSize: 22, color: '#6e7681' }}>{'// case study'}</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div style={{ display: 'flex', fontSize: 72, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, maxWidth: 1000 }}>
            {title}
          </div>
          {tagline && (
            <div style={{ display: 'flex', fontSize: 32, color: '#8b949e', maxWidth: 960 }}>{tagline}</div>
          )}
          {stack.length > 0 && (
            <div style={{ display: 'flex', gap: 14 }}>
              {stack.map((t) => (
                <div
                  key={t}
                  style={{
                    display: 'flex',
                    paddingTop: 8,
                    paddingBottom: 8,
                    paddingLeft: 16,
                    paddingRight: 16,
                    borderRadius: 8,
                    background: 'rgba(0,229,160,0.1)',
                    border: '1px solid rgba(0,229,160,0.3)',
                    color: '#00e5a0',
                    fontSize: 22,
                  }}
                >
                  {t}
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 24, color: '#6e7681' }}>
          <div style={{ display: 'flex' }}>mragentix.ai/work/{slug}</div>
          <div style={{ display: 'flex' }}>Built by Mike Rathgeb</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
