import { useSearchParams } from '@solidjs/router';

import { AuthContainer } from '@/components/auth/container';
import { AuthForm } from '@/components/auth/authForm';

export default function Login() {
  const [searchParams] = useSearchParams<Record<string, string>>();

  return (
    <div class='flex items-center justify-center h-screen'>
      <AuthContainer type='login'>
        <AuthForm next={searchParams.next || '/'} type='login' />
      </AuthContainer>
    </div>
  );
}
