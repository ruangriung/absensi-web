import { GoogleLogin, useGoogleLogin } from '@react-oauth/google';
import { useAuthStore } from '../../hooks/useAuthStore';
import { ALLOWED_DOMAIN, ADMIN_EMAILS } from '../../utils/constants';

export const GoogleLoginButton = () => {
  const loginFn = useAuthStore(state => state.login);

  const loginWithGoogle = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      // Get user info
      const userInfoResponse = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
        headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
      });
      const userInfo = await userInfoResponse.json();
      
      // Domain check
      if (ALLOWED_DOMAIN && !userInfo.email.endsWith(`@${ALLOWED_DOMAIN}`)) {
        alert('Domain email tidak diizinkan.');
        return;
      }
      
      const role = ADMIN_EMAILS.includes(userInfo.email) ? 'admin' : 'user';
      
      loginFn({
        email: userInfo.email,
        name: userInfo.name,
        picture: userInfo.picture,
        role: role,
        accessToken: tokenResponse.access_token,
      });
    },
    scope: 'https://www.googleapis.com/auth/spreadsheets profile email',
  });

  return (
    <button
      onClick={() => loginWithGoogle()}
      className="flex items-center justify-center gap-3 w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-700 font-medium hover:bg-gray-50 transition-colors shadow-sm"
    >
      <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
      Masuk dengan Google
    </button>
  );
};
