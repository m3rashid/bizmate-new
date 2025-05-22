import { onMount } from 'solid-js';
import { useNavigate, useSearchParams } from '@solidjs/router';

export default function OAuthSuccess() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  onMount(() => {
    if (searchParams.token && typeof searchParams.token === 'string') {
      localStorage.setItem('token', searchParams.token);
      // todo: get User details from this token
      navigate('/', { replace: true });
    } else {
      navigate('/auth/failure', { replace: true });
    }
  });

  return null;
}
