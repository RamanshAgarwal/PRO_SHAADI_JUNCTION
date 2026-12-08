/**
 * Fine-line wedding illustrations used inside PhotoFrame placeholders.
 * Each motif is drawn on a 200×200 grid with `currentColor` strokes so the
 * frame's tone controls its colour. Dotted strokes (round caps + 0.1 dash)
 * render marigold strings and bead chains without extra elements.
 */

export type Motif = "mandap" | "bridal" | "varmala" | "venue" | "mehendi" | "toran" | "diya";

const bead = { strokeDasharray: "0.1 6.5", strokeLinecap: "round" as const, strokeWidth: 3.4 };
const fine = { strokeWidth: 1.1 };

function Mandap() {
  return (
    <g>
      <path d="M100 13v9" {...fine} />
      <circle cx="100" cy="11" r="2.2" fill="currentColor" stroke="none" />
      <path d="M36 70c24 0 44-26 64-48 20 22 40 48 64 48" />
      <path d="M44 70c20-2 38-22 56-40 18 18 36 38 56 40" opacity=".5" {...fine} />
      <path d="M32 70h136M36 76h128" />
      <path d="M46 76v98M52 76v98M148 76v98M154 76v98" />
      <path d="M52 84q48 30 96 0M52 92q48 38 96 0" opacity=".6" {...fine} />
      <path d="M64 77v34M82 77v24M118 77v24M136 77v34" {...bead} />
      <path d="M100 77v16" {...bead} />
      <path d="M86 174v-11h28v11" />
      <path d="M100 160c-6-6-4-13 0-19 4 6 6 13 0 19Z" fill="currentColor" fillOpacity=".25" />
      <path d="M20 174h160M28 182h144" />
      <path d="M40 190h120" opacity=".4" {...fine} />
    </g>
  );
}

function Bridal() {
  return (
    <g>
      <path d="M100 4v52" {...bead} strokeWidth={2.6} strokeDasharray="0.1 5" />
      <circle cx="100" cy="66" r="9" />
      <circle cx="100" cy="66" r="3.5" fill="currentColor" fillOpacity=".35" />
      <path d="M100 75c-6 9-6 15 0 20 6-5 6-11 0-20Z" />
      <path d="M100 4C80 6 62 14 50 28M100 4c20 2 38 10 50 24" opacity=".5" {...fine} strokeDasharray="1 4" />
      {[52, 148].map((x) => (
        <g key={x}>
          <circle cx={x} cy="96" r="6" />
          <path d={`M${x} 102v10`} {...fine} />
          <path d={`M${x - 16} 136c0-18 32-18 32 0Z`} />
          <path d={`M${x - 10} 128c4-6 16-6 20 0`} opacity=".6" {...fine} />
          <path d={`M${x - 16} 142h32`} {...bead} strokeWidth={3} strokeDasharray="0.1 5.3" />
          <path d={`M${x} 146v8`} {...fine} />
          <circle cx={x} cy="157" r="2" fill="currentColor" stroke="none" />
        </g>
      ))}
      <path d="M40 168q60 46 120 0" {...bead} strokeWidth={3} strokeDasharray="0.1 6" />
      <path d="M48 166q52 36 104 0" opacity=".5" {...fine} />
      <path d="M100 192c-5-5-5-9 0-14 5 5 5 9 0 14Z" fill="currentColor" fillOpacity=".3" />
    </g>
  );
}

function Varmala() {
  return (
    <g>
      <circle cx="100" cy="30" r="10" opacity=".7" />
      <circle cx="100" cy="30" r="16" opacity=".25" {...fine} />
      <ellipse cx="80" cy="102" rx="36" ry="54" {...bead} />
      <ellipse cx="80" cy="102" rx="30" ry="48" opacity=".45" {...fine} />
      <ellipse cx="120" cy="102" rx="36" ry="54" {...bead} />
      <ellipse cx="120" cy="102" rx="30" ry="48" opacity=".45" {...fine} />
      <path d="M80 156v12M120 156v12" />
      <path d="M80 168c-5 6-5 10 0 14 5-4 5-8 0-14ZM120 168c-5 6-5 10 0 14 5-4 5-8 0-14Z" fill="currentColor" fillOpacity=".25" />
      <path d="M18 190h164" opacity=".6" />
      {[
        [38, 40],
        [162, 48],
        [30, 120],
        [172, 132],
      ].map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x} ${y! - 4}v8M${x! - 4} ${y}h8`} {...fine} opacity=".7" />
      ))}
    </g>
  );
}

function Venue() {
  return (
    <g>
      <path d="M100 26v12" {...fine} />
      <circle cx="100" cy="24" r="2" fill="currentColor" stroke="none" />
      <path d="M70 88c0-26 30-40 30-50 0 10 30 24 30 50" />
      <path d="M66 88h68" />
      {[50, 150].map((x) => (
        <g key={x}>
          <path d={`M${x - 9} 92c0-12 18-12 18 0`} />
          <path d={`M${x} 76v4`} {...fine} />
          <path d={`M${x - 10} 92h20M${x - 7} 92v10M${x + 7} 92v10`} {...fine} />
        </g>
      ))}
      <path d="M44 102h112v68H44z" />
      <path d="M86 170v-40c0-10 14-18 14-22 0 4 14 12 14 22v40" />
      <path d="M58 170v-28c0-7 8-12 8-14 0 2 8 7 8 14v28M126 170v-28c0-7 8-12 8-14 0 2 8 7 8 14v28" opacity=".8" />
      <path d="M44 112h112" opacity=".5" {...fine} />
      <path d="M16 124h28v46H16zM156 124h28v46h-28z" opacity=".8" />
      <path d="M24 170v-24c0-5 6-8 6-10 0 2 6 5 6 10v24M164 170v-24c0-5 6-8 6-10 0 2 6 5 6 10v24" opacity=".55" {...fine} />
      <path d="M8 170h184" />
      <path d="M36 180h128M60 188h80M84 195h32" opacity=".45" {...fine} />
    </g>
  );
}

function Mehendi() {
  return (
    <g>
      <path d="M104 26c46 8 66 70 38 112-22 32-74 36-90 4-12-24 4-48 26-46 18 2 24 22 12 32-8 6-18 2-18-6" />
      <path d="M104 40c36 8 50 58 28 92-18 26-58 28-70 4" opacity=".55" {...fine} />
      <path d="M104 26c46 8 66 70 38 112-22 32-74 36-90 4" {...bead} strokeWidth={2.4} strokeDasharray="0.1 9" transform="translate(-6 4) scale(1.04)" opacity=".7" />
      {[0, 60, 120, 180, 240, 300].map((r) => (
        <path
          key={r}
          d="M100 104c-3-6-3-11 0-16 3 5 3 10 0 16Z"
          transform={`rotate(${r} 100 108)`}
          opacity=".75"
          {...fine}
        />
      ))}
      <circle cx="100" cy="108" r="3" fill="currentColor" stroke="none" />
      <path d="M104 26c-8-10-6-18 4-22M146 56c10-4 18-2 22 6M156 120c10 2 16 8 16 16" {...fine} opacity=".7" />
      <circle cx="108" cy="4" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="168" cy="62" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="172" cy="136" r="1.6" fill="currentColor" stroke="none" />
    </g>
  );
}

function Toran() {
  const strands = [
    [22, 70],
    [40, 104],
    [58, 84],
    [76, 128],
    [100, 150],
    [124, 128],
    [142, 84],
    [160, 104],
    [178, 70],
  ] as const;
  return (
    <g>
      <path d="M6 22q94 18 188 0" />
      <path d="M10 30q90 52 180 0" {...bead} />
      {strands.map(([x, len]) => (
        <g key={x}>
          <path d={`M${x} 26v${len}`} {...bead} />
          <path d={`M${x} ${26 + len + 2}c-4 5-4 9 0 12 4-3 4-7 0-12Z`} fill="currentColor" fillOpacity=".3" />
        </g>
      ))}
      <path d="M30 196h140" opacity=".35" {...fine} />
    </g>
  );
}

function Diya() {
  return (
    <g>
      {[
        [56, 150, 0.85],
        [100, 140, 1],
        [144, 150, 0.85],
      ].map(([x, y, s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <circle cx="0" cy="-24" r="20" opacity=".18" fill="currentColor" stroke="none" />
          <path d="M0-12c-8-8-6-18 0-26 6 8 8 18 0 26Z" fill="currentColor" fillOpacity=".35" />
          <path d="M-26 0c4 18 48 18 52 0Z" />
          <path d="M-26 0h52M-8 0c2-4 14-4 16 0" {...fine} />
          <path d="M-18 6c6 6 30 6 36 0" opacity=".5" {...fine} />
        </g>
      ))}
      <path d="M20 176h160" opacity=".6" />
      {[
        [40, 60],
        [160, 50],
        [100, 40],
        [70, 92],
        [134, 88],
      ].map(([x, y]) => (
        <path
          key={`${x}-${y}`}
          d={`M${x} ${y! - 6}q1 5 6 6q-5 1-6 6q-1-5-6-6q5-1 6-6Z`}
          fill="currentColor"
          fillOpacity=".55"
          stroke="none"
        />
      ))}
    </g>
  );
}

const motifs: Record<Motif, () => React.JSX.Element> = {
  mandap: Mandap,
  bridal: Bridal,
  varmala: Varmala,
  venue: Venue,
  mehendi: Mehendi,
  toran: Toran,
  diya: Diya,
};

export function MotifArt({ motif, className = "" }: { motif: Motif; className?: string }) {
  const Art = motifs[motif];
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable={false}
    >
      <Art />
    </svg>
  );
}
