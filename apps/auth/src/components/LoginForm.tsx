import { useForm } from 'react-hook-form';
// Shared components consumed from the components micro-frontend via Module Federation
import { Button } from 'components/Button';
import { Input }  from 'components/Input';
import type { LoginCredentials } from '../types';
import '../styles/auth.css';

interface Props {
  onSubmit: (data: LoginCredentials) => Promise<void>;
  error?:   string;
}

export default function LoginForm({ onSubmit, error }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginCredentials>();

  return (
    <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      {error && <p className="auth-form__error">{error}</p>}

      <Input
        label="Email"
        type="email"
        placeholder="you@example.com"
        error={errors.email?.message}
        {...register('email', {
          required: 'Email is required',
          pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' },
        })}
      />

      <Input
        label="Password"
        type="password"
        placeholder="••••••••"
        error={errors.password?.message}
        {...register('password', {
          required: 'Password is required',
          minLength: { value: 6, message: 'Minimum 6 characters' },
        })}
      />

      <Button
        type="submit"
        loading={isSubmitting}
        style={{ width: '100%', marginTop: '0.5rem' }}
      >
        Sign In
      </Button>
    </form>
  );
}
