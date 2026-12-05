/** Composição estática da estrutura (SVG): fallback sem WebGL, com movimento reduzido ou em aparelhos modestos. */
export default function HeroStatic({ className = "" }: { className?: string }) {
  const floors = 6;
  const fh = 62; // altura de cada pavimento no desenho
  const baseY = 470;
  const xs = [90, 200, 310];
  return (
    <svg viewBox="0 0 440 520" fill="none" aria-hidden="true" className={className} preserveAspectRatio="xMidYMax meet">
      <line x1="10" y1={baseY} x2="430" y2={baseY} stroke="#3A4249" strokeWidth="1" />
      <rect x="58" y={baseY - 8} width="284" height="8" fill="#b5b2ab" />
      {Array.from({ length: floors }).map((_, i) => {
        const yTop = baseY - 8 - (i + 1) * fh;
        return (
          <g key={i}>
            {xs.map((x) => (
              <rect key={x} x={x - 4} y={yTop} width="8" height={fh} fill="#6f7a83" />
            ))}
            <rect x="62" y={yTop - 4} width="276" height="5" fill="#b5b2ab" />
          </g>
        );
      })}
      {/* cota */}
      <g stroke="#B8945A" strokeWidth="1.2">
        <line x1="30" y1={baseY - 8} x2="30" y2={baseY - 8 - floors * fh - 4} />
        {Array.from({ length: floors + 1 }).map((_, i) => (
          <line key={i} x1="22" y1={baseY - 8 - i * fh - (i ? 4 : 0)} x2="38" y2={baseY - 8 - i * fh - (i ? 4 : 0)} />
        ))}
      </g>
      <text x="44" y={baseY - 8 - floors * fh - 8} fill="#B8945A" fontFamily="var(--font-plex-mono), monospace" fontSize="13">
        + 18,00
      </text>
    </svg>
  );
}
