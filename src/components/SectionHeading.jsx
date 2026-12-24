export default function SectionHeading({ number, title, subtitle, centered = false, ...props }) {
  return (
    <div {...props}>
      <span
        className="block mb-2 font-mono text-[11px] font-semibold tracking-[0.2em] text-main"
        aria-hidden="true"
      >
        {number}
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
