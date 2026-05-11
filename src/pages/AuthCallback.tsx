import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';

export default function AuthCallback() {
  const navigate = useNavigate();

  useEffect(() => {
    if (!supabase) {
      navigate('/login');
      return;
    }

    const url = new URL(window.location.href);
    const code = url.searchParams.get('code');
    const error = url.searchParams.get('error');
    const errorDescription = url.searchParams.get('error_description');

    if (error) {
      navigate(`/auth/oauth-complete?error=${encodeURIComponent(error)}&error_description=${encodeURIComponent(errorDescription || '')}`);
      return;
    }

    if (code) {
      supabase.auth.exchangeCodeForSession(code).then(() => {
        navigate('/auth/oauth-complete');
      }).catch(() => {
        navigate('/auth/oauth-complete?error=exchange_failed');
      });
    } else {
      navigate('/login');
    }
  }, [navigate]);

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', color: 'var(--color-text-secondary)' }}>
      Completing sign in...
    </div>
  );
}
