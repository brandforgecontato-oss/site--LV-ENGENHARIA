/** Logo redesenhado a partir do vídeo. Substituir pelo vetor oficial quando chegar. */
export default function Logo({ className = "", title = "LV Engenharia" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 390 116" fill="none" role="img" aria-label={title} className={className}>
      <g stroke="currentColor" strokeWidth="2.6" strokeLinecap="square">
        <path d="M5 110V40L60 8l16 9" />
        <path d="M42 96V40L92 8l48 30" />
        <path d="M97 46l-1 50h17" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M118 70l10 30 12-38" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M5 110H388" stroke="currentColor" strokeWidth="2.4" strokeOpacity=".7" />
      <text x="152" y="98" fill="currentColor" fontFamily="var(--font-archivo), Arial, sans-serif" fontSize="23" fontWeight="600" letterSpacing="1.2">
        ENGENHARIA
      </text>
    </svg>
  );
}
