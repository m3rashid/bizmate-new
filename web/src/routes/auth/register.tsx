import { Navigate, useSearchParams } from '@solidjs/router';

import { auth } from '@/stores/auth';
import { AuthForm } from '@/components/auth/authForm';
import { AuthContainer } from '@/components/auth/container';

export default function Register() {
  const [searchParams] = useSearchParams<Record<string, string>>();

  if (auth().isAuthenticated) return <Navigate href={searchParams.next || '/'} />;
  return (
    <div class='flex items-center justify-center h-screen'>
      <AuthContainer type='register'>
        <AuthForm next={searchParams.next || '/'} type='register' />
      </AuthContainer>
    </div>
  );
}
