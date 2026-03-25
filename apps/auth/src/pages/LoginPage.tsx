import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import LoginForm from '../components/LoginForm';
import * as authService from '../authService';
import '../styles/auth.css';

export default function LoginPage() {
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function handleLogin({ email, password }: { email: string; password: string }) {
    try {
      setError('');
      await authService.login({ email, password });
      // Notify the shell via a custom event so the shell AuthContext can sync
      window.dispatchEvent(new CustomEvent('mf:login', { detail: authService.getCurrentUser() }));
      navigate('/dashboard');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Login failed');
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-card__header">
          <h1>Welcome back</h1>
          <p>Sign in to your account</p>
        </div>
        <LoginForm onSubmit={handleLogin} error={error} />
        <p className="auth-card__footer">
          Don&apos;t have an account?{' '}
          <Link to="/register">Create one</Link>
        </p>
      </div>
    </div>
  );
}
