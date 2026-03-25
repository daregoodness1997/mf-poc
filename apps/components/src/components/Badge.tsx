import '../styles/components.css';

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info';

interface BadgeProps {
  variant?:   BadgeVariant;
  children:   React.ReactNode;
  dot?:       boolean;
}

export function Badge({ variant = 'default', children, dot = false }: BadgeProps) {
  return (
    <span className={`badge badge--${variant}`}>
      {dot && <span className="badge__dot" />}
      {children}
    </span>
  );
}

export default Badge;
