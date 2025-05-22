import { Button } from '@/components/ui/button';
import { getGoogleOauthAuthorizeUrl } from '@/stores/auth';

export function LoginWithGoogleButton() {
  async function handleClick() {
    const url = await getGoogleOauthAuthorizeUrl();
    if (url) window.location.href = url;
  }

  return (
    <Button type='button' onClick={handleClick}>
      Login With Google
    </Button>
  );
}
