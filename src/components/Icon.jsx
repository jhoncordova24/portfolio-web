// Ícono de marca tomado de sprite.svg (se regenera con npm run build:sprite).
export function Icon({ name, className = "w-4 h-4" }) {
  return (
    <span className={className}>
      <svg className="w-full h-full fill-current" aria-hidden="true">
        <use href={`/assets/img/icons/sprite.svg#${name}`} />
      </svg>
    </span>
  );
}

// Ícono de trazo para la interfaz (flechas, menú, tema...).
export function StrokeIcon({ className = "w-4 h-4", children, ...props }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      {...props}
    >
      {children}
    </svg>
  );
}

export const ROUND = { strokeLinecap: "round", strokeLinejoin: "round" };
export const ChevronLeft = (props) => (
  <StrokeIcon {...props}>
    <polyline points="15 18 9 12 15 6" />
  </StrokeIcon>
);
export const ChevronRight = (props) => (
  <StrokeIcon {...props}>
    <polyline points="9 18 15 12 9 6" />
  </StrokeIcon>
);
