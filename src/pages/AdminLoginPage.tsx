import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useAuth } from '../context/AuthContext';
import { isSupabaseConfigured } from '../lib/supabase';

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    isAdmin,
    isLoadingAuth,
    isPreviewSandboxAdmin,
    enablePreviewSandboxAdmin,
    signInWithSupabase,
  } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isLoadingAuth && (isAdmin || isPreviewSandboxAdmin)) {
      navigate('/admin', { replace: true });
    }
  }, [isAdmin, isPreviewSandboxAdmin, isLoadingAuth, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    const res = await signInWithSupabase(email.trim(), password);
    setSubmitting(false);
    if (res.error) {
      setError(res.error);
    } else {
      navigate('/admin', { replace: true });
    }
  };

  return (
    <div className="page-enter min-h-[82vh] bg-alabaster flex items-center justify-center px-5 py-16">
      <div className="w-full max-w-md bg-white border border-stone p-8 md:p-10 space-y-8 shadow-[0_6px_30px_rgba(20,20,20,0.04)]">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <BrandLogo variant="admin" theme="light" />
          </div>
          <div className="space-y-1.5 pt-2">
            <p className="text-[10px] uppercase tracking-[0.32em] text-champagne-dark font-medium inline-flex items-center gap-1.5">
              <Lock className="w-3 h-3" />
              <span>ADMINISTRASI RUMAH PARFUM</span>
            </p>
            <h1 className="font-serif text-3xl text-ink font-normal">
              Masuk Admin
            </h1>
          </div>
        </div>

        {isSupabaseConfigured ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-[10px] uppercase tracking-[0.22em] text-ink-subtle mb-2"
              >
                Email Admin
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@lareineparfums.com"
                className="w-full bg-alabaster border border-stone px-4 py-3 text-sm text-ink focus:outline-none focus:border-champagne-dark"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-[10px] uppercase tracking-[0.22em] text-ink-subtle mb-2"
              >
                Kata Sandi
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi Supabase Auth"
                className="w-full bg-alabaster border border-stone px-4 py-3 text-sm text-ink focus:outline-none focus:border-champagne-dark"
              />
            </div>

            {error && (
              <p className="text-xs text-red-700 border border-red-300 bg-red-50 p-3">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.24em] font-medium hover:bg-champagne-dark transition-colors disabled:opacity-60"
            >
              {submitting ? 'Memverifikasi...' : 'Masuk'}
            </button>
          </form>
        ) : (
          <div className="space-y-5">
            <div className="p-4 border border-stone bg-linen text-xs text-ink-muted space-y-2 leading-relaxed">
              <p className="text-champagne-dark uppercase tracking-[0.2em] text-[10px] font-medium flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Autentikasi Supabase Diperlukan untuk Produksi</span>
              </p>
              <p>
                Tidak ada kata sandi yang ditulis di kode frontend. Konfigurasikan{' '}
                <code className="text-ink font-medium">VITE_SUPABASE_URL</code> dan{' '}
                <code className="text-ink font-medium">VITE_SUPABASE_ANON_KEY</code> pada file{' '}
                <code className="text-ink font-medium">.env</code> untuk mengaktifkan Supabase Auth.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                enablePreviewSandboxAdmin();
                navigate('/admin');
              }}
              className="w-full py-3.5 border border-champagne-dark text-champagne-dark font-medium text-[10px] uppercase tracking-[0.22em] hover:bg-champagne-dark hover:text-ivory transition-colors"
            >
              Buka Mode Sandbox Pratinjau Lokal
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
