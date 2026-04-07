import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LoadingState from '../components/ui/LoadingState';

export default function AuthCallbackPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      navigate('/dashboard', { replace: true });
    }, 800);

    return () => window.clearTimeout(timer);
  }, [navigate]);

  return <LoadingState label="Finalizing GitHub sign-in" />;
}
