import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AuthOAuthComplete() {
  const navigate = useNavigate();

  useEffect(() => {
    const url = new URL(window.location.href);
    const error = url.searchParams.get('error');
    const ok = !error;

    if (window.opener) {
      window.opener.postMessage({ type: 'summon-supabase-auth-popup-done', ok }, window.location.origin);
      window.opener.focus();
      try {
        window.close();
      } catch {
        // ignore
      }
    }

    const timer = setTimeout(() => {
      navigate('/dashboard');
    }, 1000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', color: 'var(--color-text-secondary)' }}>
      Sign in successful. Redirecting...
    </div>
  );
}
