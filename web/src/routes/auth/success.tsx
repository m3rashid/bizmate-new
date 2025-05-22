import { onMount } from 'solid-js';
import { useSearchParams } from '@solidjs/router';
import { getUserAfterOauthSuccess } from '@/stores/auth';

export default function OAuthSuccess() {
  const [searchParams] = useSearchParams();

  onMount(() => {
    if (searchParams.token && typeof searchParams.token === 'string') {
      getUserAfterOauthSuccess(searchParams.token);
    }
  });

  return null;
}
