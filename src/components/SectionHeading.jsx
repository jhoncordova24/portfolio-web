export default function SectionHeading({ number, title, subtitle, centered = false, ...props }) {
  return (
    <div {...props}>
      <span
        className={`flex items-center gap-2.5 ${centered ? "justify-center " : ""}mb-2 font-mono text-[11px] tracking-[0.2em] text-muted`}
        aria-hidden="true"
      >
        <span className="text-main font-semibold">{number}</span>
        <span className="h-px w-8 bg-current opacity-40" />
      </span>
      <h2
        className={`text-2xl ${centered ? "sm:text-3xl " : ""}font-bold tracking-tight text-main`}
      >
        {title}
      </h2>
      <p
        className={
          centered
            ? "text-xs sm:text-sm text-muted font-light max-w-sm mx-auto mt-1.5"
            : "text-xs text-muted mt-1"
        }
      >
        {subtitle}
      </p>
    </div>
  );
}
