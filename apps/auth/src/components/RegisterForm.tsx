import { useForm } from 'react-hook-form';
// Shared components consumed from the components micro-frontend via Module Federation
import { Button } from 'components/Button';
import { Input }  from 'components/Input';
import type { RegisterData } from '../types';
import '../styles/auth.css';

interface Props {
  onSubmit: (data: RegisterData) => Promise<void>;
  error?:   string;
}

export default function RegisterForm({ onSubmit, error }: Props) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterData>();

  const password = watch('password');

  return (
    <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      {error && <p className="auth-form__error">{error}</p>}

      <Input
        label="Full Name"
        type="text"
        placeholder="Jane Doe"
        error={errors.name?.message}
        {...register('name', { required: 'Name is required' })}
      />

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

      <Input
        label="Confirm Password"
        type="password"
        placeholder="••••••••"
        error={errors.confirmPassword?.message}
        {...register('confirmPassword', {
          required: 'Please confirm your password',
          validate: (v) => v === password || 'Passwords do not match',
        })}
      />

      <Button
        type="submit"
        loading={isSubmitting}
        style={{ width: '100%', marginTop: '0.5rem' }}
      >
        Create Account
      </Button>
    </form>
  );
}
