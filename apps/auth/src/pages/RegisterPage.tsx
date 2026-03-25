import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import RegisterForm from '../components/RegisterForm';
import * as authService from '../authService';
import '../styles/auth.css';

export default function RegisterPage() {
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function handleRegister(data: {
    name: string; email: string; password: string; confirmPassword: string;
  }) {
    try {
      setError('');
      await authService.register(data);
      window.dispatchEvent(new CustomEvent('mf:login', { detail: authService.getCurrentUser() }));
      navigate('/dashboard');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Registration failed');
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-card__header">
          <h1>Create account</h1>
          <p>Get started for free</p>
        </div>
        <RegisterForm onSubmit={handleRegister} error={error} />
        <p className="auth-card__footer">
          Already have an account?{' '}
          <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
