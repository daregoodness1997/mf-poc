// Remote type declarations for the sales micro-frontend

declare module 'components/Button' {
  interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    loading?: boolean;
  }
  export const Button: React.ComponentType<ButtonProps>;
  export default Button;
}

declare module 'components/Card' {
  interface CardProps {
    title?: string;
    subtitle?: string;
    children: React.ReactNode;
    footer?: React.ReactNode;
    className?: string;
  }
  export const Card: React.ComponentType<CardProps>;
  export default Card;
}

declare module 'components/Input' {
  interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helperText?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
  }
  export const Input: React.ForwardRefExoticComponent<InputProps & React.RefAttributes<HTMLInputElement>>;
  export default Input;
}

declare module 'components/Modal' {
  interface ModalProps {
    open: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
    footer?: React.ReactNode;
    size?: 'sm' | 'md' | 'lg';
  }
  export const Modal: React.ComponentType<ModalProps>;
  export default Modal;
}

declare module 'components/Badge' {
  interface BadgeProps {
    variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
    children: React.ReactNode;
    dot?: boolean;
  }
  export const Badge: React.ComponentType<BadgeProps>;
  export default Badge;
}

declare module 'components/Spinner' {
  interface SpinnerProps {
    size?: 'sm' | 'md' | 'lg';
    color?: string;
  }
  export const Spinner: React.ComponentType<SpinnerProps>;
  export default Spinner;
}

declare module 'sharedUtils/formatters' {
  export function formatCurrency(value: number, currency?: string, locale?: string): string;
  export function formatDate(date: Date | string | number, options?: Intl.DateTimeFormatOptions, locale?: string): string;
  export function formatRelativeTime(date: Date | string | number): string;
}
