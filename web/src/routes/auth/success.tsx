import { onMount } from 'solid-js';
import { toast } from 'solid-sonner';
import { useNavigate, useSearchParams } from '@solidjs/router';

import { getUserAfterOauthSuccess } from '@/stores/auth';

export default function OAuthSuccess() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  onMount(() => {
    if (searchParams.token && typeof searchParams.token === 'string') {
      const success = getUserAfterOauthSuccess(searchParams.token);
      if (success) {
        toast.success('Welcome', { description: 'You are logged in' });
        navigate('/', { replace: true });
      } else {
        toast.error('Could not log you in', { description: 'Please try again later' });
        navigate('/auth/failure', { replace: true });
      }
    }
  });

  return null;
}
