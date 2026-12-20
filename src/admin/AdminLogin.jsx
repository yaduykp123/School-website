import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import Logo from '../components/Logo';
import Button from '../components/Button';

function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.post('/auth/login', { email, password });
      navigate('/admin');
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Login failed. Check your credentials and make sure the backend server is running.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-12">
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6 flex justify-center">
          <Logo />
        </div>

        <h1 className="text-center text-xl font-bold text-slate-900">Admin &amp; Staff Login</h1>
        <p className="mt-1 text-center text-sm text-slate-500">
          Sign in to manage admissions, enquiries, news, events, and gallery.
        </p>

        {error && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="label-text" htmlFor="admin-email">
              Email Address
            </label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="admin@raynottschool.edu.in"
              className="input-field"
            />
          </div>

          <div>
            <label className="label-text" htmlFor="admin-password">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter password"
              className="input-field"
            />
          </div>

          <Button type="submit" variant="violet" disabled={loading} className="w-full">
            {loading ? 'Signing in...' : 'Login to Admin Panel'}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Link to="/" className="text-xs font-medium text-[#2563EB] hover:underline">
            Back to School Website
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
