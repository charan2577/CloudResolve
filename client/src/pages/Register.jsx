import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  Cloud,
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  LoaderCircle,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';
import { getErrorMessage } from '../services/api';

export default function Register() {
  const navigate = useNavigate();

  const { register, loading, isAuthenticated } = useAuth();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (form.name.trim().length < 2) {
      toast.error('Please enter a valid name.');
      return;
    }

    if (form.password.length < 8) {
      toast.error('Password must contain at least 8 characters.');
      return;
    }

    if (new TextEncoder().encode(form.password).length > 72) {
      toast.error('Password must not exceed 72 bytes.');
      return;
    }

    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }

    try {
      const response = await register({
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
      });

      if (!response.success) {
        throw new Error(response.error || 'Registration failed.');
      }

      toast.success('Account created successfully. Please sign in.');

      navigate('/login', { replace: true });
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="auth-page">

      {/* Branding section */}
      <section className="auth-brand-panel">

        <div className="auth-brand">
          <div className="brand-icon">
            <Cloud size={32} />
          </div>

          <span>CloudResolve</span>
        </div>

        <div className="auth-brand-content">

          <div className="auth-label">
            YOUR CLOUD. YOUR CONTROL.
          </div>

          <h1>
            Build reliability.
            <br />
            <span>Resolve faster.</span>
          </h1>

          <p>
            Create your CloudResolve workspace and simplify
            the way you monitor, manage, and resolve
            cloud incidents.
          </p>

          <div className="auth-features">

            <div className="auth-feature">
              <CheckCircle2 size={24} />

              <div>
                <h3>Centralized Incident Management</h3>
                <p>Manage your cloud incidents in one place.</p>
              </div>
            </div>

            <div className="auth-feature">
              <CheckCircle2 size={24} />

              <div>
                <h3>Complete Resolution History</h3>
                <p>Track every stage of an incident lifecycle.</p>
              </div>
            </div>

            <div className="auth-feature">
              <CheckCircle2 size={24} />

              <div>
                <h3>Dashboard Analytics</h3>
                <p>Make informed decisions with useful insights.</p>
              </div>
            </div>

          </div>

        </div>

        <div className="auth-brand-footer">
          CloudResolve · Monitor. Manage. Resolve.
        </div>

      </section>

      {/* Registration form */}
      <section className="auth-form-panel">

        <div className="auth-form-container">

          <div className="auth-form-icon">
            <Cloud size={30} />
          </div>

          <h2>Create your account</h2>

          <p className="auth-subtitle">
            Get started with your CloudResolve workspace.
          </p>

          <form
            className="auth-form"
            onSubmit={handleSubmit}
          >

            {/* Full name */}
            <div className="form-group">

              <label htmlFor="name">Full name</label>

              <div className="input-wrapper">

                <UserRound size={19} />

                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                  minLength={2}
                  maxLength={100}
                  required
                  disabled={loading}
                />

              </div>

            </div>

            {/* Email */}
            <div className="form-group">

              <label htmlFor="email">Email address</label>

              <div className="input-wrapper">

                <Mail size={19} />

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                  disabled={loading}
                />

              </div>

            </div>

            {/* Password */}
            <div className="form-group">

              <label htmlFor="password">Password</label>

              <div className="input-wrapper">

                <LockKeyhole size={19} />

                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Create a password"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  minLength={8}
                  required
                  disabled={loading}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  aria-label={
                    showPassword
                      ? 'Hide passwords'
                      : 'Show passwords'
                  }
                >
                  {showPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />}
                </button>

              </div>

              <small className="form-hint">
                Use at least 8 characters.
              </small>

            </div>

            {/* Confirm password */}
            <div className="form-group">

              <label htmlFor="confirmPassword">
                Confirm password
              </label>

              <div className="input-wrapper">

                <LockKeyhole size={19} />

                <input
                  id="confirmPassword"
                  type={showPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                  disabled={loading}
                />

              </div>

            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="auth-submit-button"
              disabled={loading}
            >

              {loading ? (
                <>
                  <LoaderCircle
                    size={20}
                    className="spinner"
                  />
                  Creating account...
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight size={20} />
                </>
              )}

            </button>

          </form>

          <p className="auth-switch">
            Already have an account?{' '}
            <Link to="/login">Sign in</Link>
          </p>

          <div className="auth-security-note">
            <ShieldCheck size={16} />
            Secure, authenticated workspace
          </div>

        </div>

      </section>

    </div>
  );
}