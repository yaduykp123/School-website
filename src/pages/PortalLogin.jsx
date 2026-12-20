import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import Button from '../components/Button';

function PortalLogin({ portalType = 'Parent' }) {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    setNotice(
      `The ${portalType} portal will be enabled in the next phase of the school system. For now, please contact the school office for login credentials or student updates.`
    );
  }

  return (
    <div>
      <PageBanner
        title={`${portalType} Login`}
        subtitle={`Access portal information for Raynott International School ${portalType.toLowerCase()}s.`}
        accent={portalType === 'Parent' ? 'violet' : 'blue'}
      />

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-md px-4">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-slate-900">{portalType} Portal</h2>
            <p className="mt-1 text-sm text-slate-600">
              Sign in with your school-issued {portalType.toLowerCase()} ID.
            </p>

            {notice && (
              <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                {notice}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="label-text" htmlFor="portal-id">
                  {portalType} ID / Email
                </label>
                <input
                  id="portal-id"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  required
                  placeholder={`Enter ${portalType.toLowerCase()} ID`}
                  className="input-field"
                />
              </div>
              <div>
                <label className="label-text" htmlFor="portal-pass">
                  Password
                </label>
                <input
                  id="portal-pass"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Enter password"
                  className="input-field"
                />
              </div>
              <Button type="submit" variant="blue" className="w-full">
                Sign In
              </Button>
            </form>

            <div className="mt-5 border-t border-slate-100 pt-4 text-center text-xs text-slate-500">
              Are you an administrator or staff manager?{' '}
              <Link to="/admin/login" className="font-semibold text-[#6A0DAD] hover:underline">
                Go to Staff / Admin Login
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default PortalLogin;
