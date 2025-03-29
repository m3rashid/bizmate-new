import { useSearchParams } from '@solidjs/router';

import { AuthForm } from '@/components/auth/authForm';
import { AuthContainer } from '@/components/auth/container';

export default function Register() {
  const [searchParams] = useSearchParams<Record<string, string>>();

  return (
    <div class='flex items-center justify-center h-screen'>
      <AuthContainer type='register'>
        <AuthForm next={searchParams.next || '/'} type='register' />
      </AuthContainer>
    </div>
  );
}
