/**
 * Validation utilities — functions that return null on success
 * or an error message string on failure.
 */

type Validator<T = string> = (value: T) => string | null;

export const isRequired: Validator = (v) =>
  v.trim().length === 0 ? 'This field is required' : null;

export const minLength =
  (min: number): Validator =>
  (v) =>
    v.length < min ? `Minimum ${min} characters required` : null;

export const maxLength =
  (max: number): Validator =>
  (v) =>
    v.length > max ? `Maximum ${max} characters allowed` : null;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const isEmail: Validator = (v) =>
  EMAIL_RE.test(v) ? null : 'Invalid email address';

const URL_RE = /^https?:\/\/.+\..+/;
export const isUrl: Validator = (v) =>
  URL_RE.test(v) ? null : 'Invalid URL (must start with http/https)';

const STRONG_PASSWORD_RE = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z\d]).{8,}$/;
export const isStrongPassword: Validator = (v) =>
  STRONG_PASSWORD_RE.test(v)
    ? null
    : 'Password must be ≥8 chars with uppercase, lowercase, digit and special character';

export const isNumeric: Validator = (v) =>
  /^\d+$/.test(v) ? null : 'Must be a numeric value';

export const isPositiveNumber: Validator<number> = (v) =>
  v > 0 ? null : 'Must be a positive number';

/** Compose validators — returns the first error found. */
export function composeValidators<T>(...validators: Validator<T>[]): Validator<T> {
  return (value: T) => {
    for (const v of validators) {
      const err = v(value);
      if (err) return err;
    }
    return null;
  };
}
