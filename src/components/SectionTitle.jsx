export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-2xl ${alignClass} mb-12`}>
      {eyebrow && (
        <p
          className={`font-mono text-xs tracking-[0.25em] uppercase mb-3 ${
            light ? "text-gold" : "text-ember"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display font-semibold text-4xl md:text-5xl leading-[1.05] ${
          light ? "text-cream" : "text-char"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base md:text-lg ${
            light ? "text-cream/70" : "text-char/70"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
