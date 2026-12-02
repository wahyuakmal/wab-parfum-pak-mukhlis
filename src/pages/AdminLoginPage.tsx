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
    <div className="page-enter min-h-[82vh] bg-obsidian flex items-center justify-center px-5 py-16">
      <div className="w-full max-w-md bg-charcoal/60 border border-white/10 p-8 md:p-10 space-y-8">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <BrandLogo variant="admin" />
          </div>
          <div className="space-y-1.5 pt-2">
            <p className="text-[10px] uppercase tracking-[0.32em] text-champagne inline-flex items-center gap-1.5">
              <Lock className="w-3 h-3" />
              <span>ADMINISTRASI RUMAH PARFUM</span>
            </p>
            <h1 className="font-serif text-3xl text-ivory font-normal">
              Masuk Admin
            </h1>
          </div>
        </div>

        {isSupabaseConfigured ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-[10px] uppercase tracking-[0.22em] text-ivory-subtle mb-2"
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
                className="w-full bg-obsidian border border-white/15 px-4 py-3 text-sm text-ivory focus:outline-none focus:border-champagne"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-[10px] uppercase tracking-[0.22em] text-ivory-subtle mb-2"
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
                className="w-full bg-obsidian border border-white/15 px-4 py-3 text-sm text-ivory focus:outline-none focus:border-champagne"
              />
            </div>

            {error && (
              <p className="text-xs text-red-400 border border-red-400/30 bg-red-950/30 p-3">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 bg-ivory text-obsidian text-[11px] uppercase tracking-[0.24em] font-medium hover:bg-champagne transition-colors disabled:opacity-60"
            >
              {submitting ? 'Memverifikasi...' : 'Masuk'}
            </button>
          </form>
        ) : (
          <div className="space-y-5">
            <div className="p-4 border border-champagne/30 bg-obsidian text-xs text-ivory-muted space-y-2 leading-relaxed">
              <p className="text-champagne uppercase tracking-[0.2em] text-[10px] flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Autentikasi Supabase Diperlukan untuk Produksi</span>
              </p>
              <p>
                Tidak ada kata sandi yang ditulis di kode frontend. Konfigurasikan{' '}
                <code className="text-ivory">VITE_SUPABASE_URL</code> dan{' '}
                <code className="text-ivory">VITE_SUPABASE_ANON_KEY</code> pada file{' '}
                <code className="text-ivory">.env</code> untuk mengaktifkan Supabase Auth.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                enablePreviewSandboxAdmin();
                navigate('/admin');
              }}
              className="w-full py-3.5 border border-champagne text-champagne text-[10px] uppercase tracking-[0.22em] hover:bg-champagne hover:text-obsidian transition-colors"
            >
              Buka Mode Sandbox Pratinjau Lokal
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
