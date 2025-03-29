import { AuthContainer } from '@/components/auth/container';
import { ForgotResetPassword } from '@/components/auth/forgotReset';

export default function ForgotPassword() {
  return (
    <div class='flex items-center justify-center h-screen'>
      <AuthContainer type='resetPassword'>
        <ForgotResetPassword type='resetPassword' />
      </AuthContainer>
    </div>
  );
}
