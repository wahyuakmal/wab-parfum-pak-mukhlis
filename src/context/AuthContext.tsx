import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

interface AuthContextValue {
  session: Session | null;
  user: User | null;
  isAdmin: boolean;
  isLoadingAuth: boolean;
  isPreviewSandboxAdmin: boolean;
  enablePreviewSandboxAdmin: () => void;
  exitPreviewSandboxAdmin: () => void;
  signInWithSupabase: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const PREVIEW_SANDBOX_KEY = 'la_reine_preview_admin_sandbox';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);
  const [isPreviewSandboxAdmin, setIsPreviewSandboxAdmin] = useState<boolean>(() => {
    if (isSupabaseConfigured) return false;
    return sessionStorage.getItem(PREVIEW_SANDBOX_KEY) === 'true';
  });

  const verifyAdminRole = useCallback(async (currentUser: User | null) => {
    if (!currentUser || !supabase) {
      setIsAdmin(false);
      return;
    }
    const { data, error } = await supabase
      .from('admin_users')
      .select('user_id')
      .eq('user_id', currentUser.id)
      .maybeSingle();

    setIsAdmin(!error && Boolean(data));
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setIsLoadingAuth(false);
      return;
    }

    let mounted = true;
    supabase.auth.getSession().then(async ({ data }) => {
      if (!mounted) return;
      setSession(data.session);
      setUser(data.session?.user ?? null);
      await verifyAdminRole(data.session?.user ?? null);
      if (mounted) setIsLoadingAuth(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(async (_event, newSession) => {
      setSession(newSession);
      setUser(newSession?.user ?? null);
      await verifyAdminRole(newSession?.user ?? null);
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, [verifyAdminRole]);

  const signInWithSupabase = useCallback(async (email: string, password: string) => {
    if (!isSupabaseConfigured || !supabase) {
      return {
        error:
          'Supabase belum dikonfigurasi. Tambahkan VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY ke .env untuk login admin.',
      };
    }
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };

    if (data.user) {
      const { data: adminRow } = await supabase
        .from('admin_users')
        .select('user_id')
        .eq('user_id', data.user.id)
        .maybeSingle();

      if (!adminRow) {
        await supabase.auth.signOut();
        return {
          error:
            'Akun berhasil masuk, namun belum memiliki hak akses admin di tabel admin_users.',
        };
      }
      setIsAdmin(true);
    }
    return { error: null };
  }, []);

  const signOut = useCallback(async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    sessionStorage.removeItem(PREVIEW_SANDBOX_KEY);
    setIsPreviewSandboxAdmin(false);
    setIsAdmin(false);
    setSession(null);
    setUser(null);
  }, []);

  const enablePreviewSandboxAdmin = useCallback(() => {
    if (isSupabaseConfigured) return;
    sessionStorage.setItem(PREVIEW_SANDBOX_KEY, 'true');
    setIsPreviewSandboxAdmin(true);
  }, []);

  const exitPreviewSandboxAdmin = useCallback(() => {
    sessionStorage.removeItem(PREVIEW_SANDBOX_KEY);
    setIsPreviewSandboxAdmin(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        session,
        user,
        isAdmin,
        isLoadingAuth,
        isPreviewSandboxAdmin,
        enablePreviewSandboxAdmin,
        exitPreviewSandboxAdmin,
        signInWithSupabase,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
