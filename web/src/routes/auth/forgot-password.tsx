import { AuthContainer } from '@/components/auth/container';
import { ForgotResetPassword } from '@/components/auth/forgotReset';

export default function ForgotPassword() {
  return (
    <div class='flex items-center justify-center h-screen'>
      <AuthContainer type='forgotPassword'>
        <ForgotResetPassword type='forgotPassword' />
      </AuthContainer>
    </div>
  );
}
