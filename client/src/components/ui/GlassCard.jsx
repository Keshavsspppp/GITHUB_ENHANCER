export default function GlassCard({ children, className = '' }) {
  return <div className={`glass-panel rounded-[1.75rem] p-5 ${className}`}>{children}</div>;
}
