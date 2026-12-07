interface Props {
  theme: string;
}

/* Versailles backdrop: a fleur-de-lis diaper on ivory (day) or royal
   azure (night), lit by a candle glow at the top and darkened at the
   edges like an old oil painting. */
const Background: React.FC<Props> = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="baroque-pattern absolute inset-0" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 45% at 50% 0%, var(--candle), transparent 70%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 75% at 50% 45%, transparent 55%, var(--vignette) 100%)',
        }}
      />
    </div>
  );
};

export default Background;
