import { onMount } from 'solid-js';
import { useNavigate, useSearchParams } from '@solidjs/router';
import { Button } from '@/components/ui/button';
import { toast } from 'solid-sonner';

const errorMap: Record<string, string> = {
  no_state: 'Invalid request state',
  exchange_failed: 'Token exchange failed for the user',
  user_not_found: 'Could not find the user',
  no_primary_email: "Could not find user's email",
};

export default function OAuthFailure() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  onMount(() => {
    if (searchParams.error && typeof searchParams.error === 'string') {
      const message = errorMap[searchParams.error] ?? 'Internal server error';
      toast.error(message);
    }
  });

  return (
    <div class=''>
      <Button onClick={() => navigate('/')}>Go Home</Button>
    </div>
  );
}
