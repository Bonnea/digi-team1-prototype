interface QrGraphicProps {
  seed?: string;
  size?: number;
  label?: string;
}

/**
 * Deterministic inline SVG QR code motif for the sample admit card.
 */
export function QrGraphic({ seed = 'results.moeys.gov.kh', size = 112, label = 'QR code linking to official results website' }: QrGraphicProps) {
  const grid = 21;
  const cells: boolean[][] = Array.from({ length: grid }, () => Array(grid).fill(false));

  const drawFinder = (r0: number, c0: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        cells[r0 + r][c0 + c] = isBorder || isCenter;
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, grid - 7);
  drawFinder(grid - 7, 0);

  // Timing patterns
  for (let i = 8; i < grid - 8; i++) {
    cells[6][i] = i % 2 === 0;
    cells[i][6] = i % 2 === 0;
  }

  // Deterministic pseudo-random data modules based on seed
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const inFinderArea = (r: number, c: number) =>
    (r < 8 && c < 8) || (r < 8 && c >= grid - 8) || (r >= grid - 8 && c < 8);

  for (let r = 0; r < grid; r++) {
    for (let c = 0; c < grid; c++) {
      if (inFinderArea(r, c) || r === 6 || c === 6) continue;
      hash ^= (r * 31 + c * 17) & 0xff;
      hash = Math.imul(hash, 16777619);
      cells[r][c] = ((hash >>> 0) % 100) < 52;
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${grid} ${grid}`}
      role="img"
      aria-label={label}
      className="block rounded-sm bg-white p-1.5 border border-[#CBD5E1]"
    >
      <rect width={grid} height={grid} fill="#FFFFFF" />
      {cells.map((row, r) =>
        row.map((filled, c) =>
          filled ? (
            <rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill="#0F172A" />
          ) : null
        )
      )}
    </svg>
  );
}
