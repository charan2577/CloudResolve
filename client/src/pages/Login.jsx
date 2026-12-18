import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  Cloud,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Activity,
  BarChart3,
  LoaderCircle,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';
import { getErrorMessage } from '../services/api';

export default function Login() {
  const navigate = useNavigate();

  const { login, loading, isAuthenticated } = useAuth();

  const [form, setForm] = useState({
    email: '',
    password: '',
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

    if (!form.email.trim() || !form.password) {
      toast.error('Please enter your email and password.');
      return;
    }

    try {
      const user = await login({
        email: form.email.trim(),
        password: form.password,
      });

      toast.success(`Welcome back, ${user.name}!`);

      navigate('/dashboard', { replace: true });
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
            CLOUD INCIDENT MANAGEMENT
          </div>

          <h1>
            Monitor. Manage.
            <br />
            <span>Resolve.</span>
          </h1>

          <p>
            Take control of cloud incidents with a unified
            platform built for visibility, reliability,
            and faster resolution.
          </p>

          <div className="auth-features">

            <div className="auth-feature">
              <Activity size={24} />

              <div>
                <h3>Incident Tracking</h3>
                <p>Monitor and manage cloud incidents.</p>
              </div>
            </div>

            <div className="auth-feature">
              <BarChart3 size={24} />

              <div>
                <h3>Actionable Analytics</h3>
                <p>Understand incident trends and performance.</p>
              </div>
            </div>

            <div className="auth-feature">
              <ShieldCheck size={24} />

              <div>
                <h3>Secure Workspace</h3>
                <p>Manage incidents with protected access.</p>
              </div>
            </div>

          </div>
        </div>

        <div className="auth-brand-footer">
          CloudResolve · Cloud Incident Management Platform
        </div>

      </section>

      {/* Login form section */}
      <section className="auth-form-panel">

        <div className="auth-form-container">

          <div className="auth-form-icon">
            <Cloud size={30} />
          </div>

          <h2>Welcome back</h2>

          <p className="auth-subtitle">
            Sign in to your CloudResolve workspace.
          </p>

          <form
            className="auth-form"
            onSubmit={handleSubmit}
          >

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

            <div className="form-group">

              <label htmlFor="password">Password</label>

              <div className="input-wrapper">

                <LockKeyhole size={19} />

                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="current-password"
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
                      ? 'Hide password'
                      : 'Show password'
                  }
                >
                  {showPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />}
                </button>

              </div>

            </div>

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
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight size={20} />
                </>
              )}

            </button>

          </form>

          <p className="auth-switch">
            Don't have an account?{' '}
            <Link to="/register">
              Create an account
            </Link>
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