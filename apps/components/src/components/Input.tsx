import { forwardRef } from 'react';
import '../styles/components.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?:       string;
  error?:       string;
  helperText?:  string;
  leftIcon?:    React.ReactNode;
  rightIcon?:   React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, leftIcon, rightIcon, className = '', id, ...rest }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');
    return (
      <div className="input-wrapper">
        {label && <label className="input-label" htmlFor={inputId}>{label}</label>}
        <div className={`input-field ${error ? 'input-field--error' : ''} ${className}`}>
          {leftIcon  && <span className="input-icon input-icon--left">{leftIcon}</span>}
          <input id={inputId} ref={ref} {...rest} />
          {rightIcon && <span className="input-icon input-icon--right">{rightIcon}</span>}
        </div>
        {error      && <p className="input-error">{error}</p>}
        {!error && helperText && <p className="input-helper">{helperText}</p>}
      </div>
    );
  }
);
Input.displayName = 'Input';
export default Input;
