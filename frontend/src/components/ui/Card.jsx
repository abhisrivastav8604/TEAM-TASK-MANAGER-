export function Card({ children, className = '' }) {
  return (
    <div className={`bg-surface rounded-2xl shadow-card border border-neutral-100 overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
