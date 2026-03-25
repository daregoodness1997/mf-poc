import { ReactNode } from 'react';
import '../styles/components.css';

interface CardProps {
  title?:     string;
  subtitle?:  string;
  children:   ReactNode;
  footer?:    ReactNode;
  className?: string;
}

export function Card({ title, subtitle, children, footer, className = '' }: CardProps) {
  return (
    <div className={`card ${className}`}>
      {(title || subtitle) && (
        <div className="card__header">
          {title    && <h3 className="card__title">{title}</h3>}
          {subtitle && <p  className="card__subtitle">{subtitle}</p>}
        </div>
      )}
      <div className="card__body">{children}</div>
      {footer && <div className="card__footer">{footer}</div>}
    </div>
  );
}

export default Card;
