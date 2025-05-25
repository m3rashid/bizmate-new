import { Navigate, useSearchParams } from '@solidjs/router';

import { auth } from '@/stores/auth';
import { AuthForm } from '@/components/auth/authForm';
import { AuthContainer } from '@/components/auth/container';

export default function Login() {
  const [searchParams] = useSearchParams<Record<string, string>>();

  if (auth().isAuthenticated) return <Navigate href={searchParams.next || '/'} />;
  return (
    <div class='flex items-center justify-center h-screen'>
      <AuthContainer type='login'>
        <AuthForm next={searchParams.next || '/'} type='login' />
      </AuthContainer>
    </div>
  );
}
