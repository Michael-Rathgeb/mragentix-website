import type { Architecture, ArchitectureNode } from '@/content/types';

/**
 * Inline SVG architecture diagram, rendered on the server from content data.
 * Nodes sharing a `group` stack in one column; columns run left to right in
 * the order groups first appear. Ungrouped nodes each get their own column.
 * The drawing carries only nodes and arrows; edge labels and node details are
 * listed below it as text, where they stay readable at any size and never
 * collide with each other or with the connector curves.
 */

const COL_W = 256;
const NODE_W = 168;
const NODE_H = 54;
const ROW_GAP = 30;
const PAD_X = 24;
const PAD_Y = 28;

interface Placed {
  node: ArchitectureNode;
  x: number;
  y: number;
  col: number;
}

function layout(nodes: ArchitectureNode[]) {
  const columns: string[] = [];
  const colOf = (n: ArchitectureNode, i: number) => n.group ?? `__node-${i}`;
  nodes.forEach((n, i) => {
    const key = colOf(n, i);
    if (!columns.includes(key)) columns.push(key);
  });

  const rowsInCol = new Map<string, number>();
  const placed = new Map<string, Placed>();
  nodes.forEach((n, i) => {
    const key = colOf(n, i);
    const col = columns.indexOf(key);
    const row = rowsInCol.get(key) ?? 0;
    rowsInCol.set(key, row + 1);
    placed.set(n.id, {
      node: n,
      col,
      x: PAD_X + col * COL_W,
      y: PAD_Y + row * (NODE_H + ROW_GAP),
    });
  });

  const maxRows = Math.max(1, ...rowsInCol.values());
  const width = PAD_X * 2 + (columns.length - 1) * COL_W + NODE_W;
  const height = PAD_Y * 2 + maxRows * NODE_H + (maxRows - 1) * ROW_GAP;
  return { placed, width, height };
}

/** Node labels wrap onto two lines past this many characters (keep labels short). */
const WRAP_AT = 20;

function wrapLabel(label: string): string[] {
  if (label.length <= WRAP_AT || !label.includes(' ')) return [label];
  const mid = label.length / 2;
  let best = -1;
  for (let i = 0; i < label.length; i++) {
    if (label[i] === ' ' && (best === -1 || Math.abs(i - mid) < Math.abs(best - mid))) best = i;
  }
  return [label.slice(0, best), label.slice(best + 1)];
}

function edgePath(a: Placed, b: Placed) {
  if (a.col === b.col) {
    // Same column: straight down (or up) between node edges.
    const x = a.x + NODE_W / 2;
    const down = b.y > a.y;
    const y1 = down ? a.y + NODE_H : a.y;
    const y2 = down ? b.y : b.y + NODE_H;
    return { d: `M ${x} ${y1} L ${x} ${y2}`, mx: x, my: (y1 + y2) / 2 };
  }
  const forward = b.col > a.col;
  const x1 = forward ? a.x + NODE_W : a.x;
  const x2 = forward ? b.x : b.x + NODE_W;
  const y1 = a.y + NODE_H / 2;
  const y2 = b.y + NODE_H / 2;
  const dx = Math.max(40, Math.abs(x2 - x1) / 2) * (forward ? 1 : -1);
  return {
    d: `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`,
    mx: (x1 + x2) / 2,
    my: (y1 + y2) / 2,
  };
}

export default function ArchitectureDiagram({ architecture, id }: { architecture: Architecture; id: string }) {
  const { nodes, edges, summary } = architecture;
  if (nodes.length === 0) return null;

  const { placed, width, height } = layout(nodes);
  const labelOf = (nodeId: string) => placed.get(nodeId)?.node.label ?? nodeId;
  const flows = edges
    .filter((e) => placed.has(e.from) && placed.has(e.to))
    .map((e) => ({ from: labelOf(e.from), to: labelOf(e.to), label: e.label }));
  const markerId = `arch-arrow-${id}`;
  const descId = `arch-desc-${id}`;

  return (
    <figure className="card p-4 md:p-6">
      <div className="grid grid-cols-1 gap-2 sm:hidden" role="img" aria-label="Architecture components">
        {nodes.map((node) => (
          <div key={node.id} className="relative min-w-0 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] py-3 pr-3 pl-4">
            <span className="absolute top-3 bottom-3 left-0 w-[3px] rounded-r bg-[var(--accent)]" aria-hidden />
            {node.group && (
              <span className="mb-1 block font-[var(--font-mono)] text-xs uppercase tracking-wider text-[var(--text-muted)]">
                {node.group}
              </span>
            )}
            <span className="block text-sm font-semibold text-[var(--text-primary)]">{node.label}</span>
          </div>
        ))}
      </div>

      <div className="hidden overflow-x-auto sm:block">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          width={width}
          height={height}
          className="block mx-auto max-w-full h-auto"
          style={{ minWidth: Math.min(width, 560) }}
          role="img"
          aria-label="Architecture diagram"
          aria-describedby={descId}
        >
          <desc id={descId}>{summary}</desc>
          <defs>
            <marker id={markerId} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: 'var(--accent)' }} />
            </marker>
          </defs>

          {edges.map((e, i) => {
            const a = placed.get(e.from);
            const b = placed.get(e.to);
            if (!a || !b) return null;
            return (
              <path
                key={`${e.from}-${e.to}-${i}`}
                d={edgePath(a, b).d}
                fill="none"
                markerEnd={`url(#${markerId})`}
                style={{ stroke: 'var(--accent)', strokeWidth: 1.75, opacity: 0.85 }}
              />
            );
          })}

          {[...placed.values()].map(({ node, x, y }) => (
            <g key={node.id}>
              <rect
                x={x}
                y={y}
                width={NODE_W}
                height={NODE_H}
                rx={10}
                style={{ fill: 'var(--bg-elevated)', stroke: 'var(--border)', strokeWidth: 1 }}
              />
              <rect x={x} y={y + 12} width={3} height={NODE_H - 24} rx={1.5} style={{ fill: 'var(--accent)' }} />
              <text
                x={x + NODE_W / 2}
                y={y + NODE_H / 2 + 5}
                textAnchor="middle"
                style={{ fill: 'var(--text-primary)', fontSize: 13, fontWeight: 600 }}
              >
                {wrapLabel(node.label).map((line, i, lines) => (
                  <tspan key={i} x={x + NODE_W / 2} dy={i === 0 ? (lines.length - 1) * -8 : 16}>
                    {line}
                  </tspan>
                ))}
              </text>
            </g>
          ))}

        </svg>
      </div>

      <figcaption className="mt-5 pt-5 border-t border-[var(--border)]">
        <p className="text-sm text-[var(--text-secondary)] mb-4">{summary}</p>
        {flows.length > 0 && (
          <div className="mb-5">
            <h4 className="mb-2 font-[var(--font-mono)] text-xs uppercase tracking-wider text-[var(--accent)]">How it flows</h4>
            <ol className="grid grid-cols-1 gap-y-2">
              {flows.map((f, i) => (
                <li key={i} className="grid min-w-0 grid-cols-[1.75rem_minmax(0,1fr)] items-start text-sm text-[var(--text-secondary)]">
                  <span className="font-[var(--font-mono)] text-xs leading-5 text-[var(--text-muted)] tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="min-w-0 break-words">
                    <span className="whitespace-nowrap">
                      <span className="font-semibold text-[var(--text-primary)]">{f.from}</span>
                      <span aria-hidden="true" className="mx-1.5 text-[var(--accent)]">{'→'}</span>
                      <span className="sr-only"> to </span>
                    </span>
                    <span className="font-semibold text-[var(--text-primary)]">
                      {f.to}
                      {f.label && <span className="font-normal text-[var(--text-muted)]">{`: ${f.label}`}</span>}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        )}
        {nodes.some((n) => n.detail) && (
          <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
            {nodes
              .filter((n) => n.detail)
              .map((n) => (
                <div key={n.id}>
                  <dt className="text-sm font-semibold text-[var(--text-primary)]">{n.label}</dt>
                  <dd className="text-sm text-[var(--text-secondary)]">{n.detail}</dd>
                </div>
              ))}
          </dl>
        )}
      </figcaption>
    </figure>
  );
}
