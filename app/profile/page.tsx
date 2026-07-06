import { createClient } from '@/lib/supabase/server'; // adjust if your server client path differs
import { GoogleLoginButton } from '@/components/auth/GoogleLoginButton'; // adjust to your actual path

export default async function ProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-sm flex-col items-center justify-center gap-6 px-6">
      {user ? (
        <div className="flex w-full flex-col items-center gap-4 text-center">
          {user.user_metadata?.avatar_url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.user_metadata.avatar_url}
              alt="Profile avatar"
              className="h-16 w-16 rounded-full"
            />
          )}
          <div>
            <p className="text-lg font-semibold text-white">
              {user.user_metadata?.full_name ?? user.email}
            </p>
            <p className="text-sm text-neutral-400">{user.email}</p>
          </div>
        </div>
      ) : (
        <div className="flex w-full flex-col items-center gap-4 text-center">
          <h1 className="text-xl font-semibold text-white">Sign in to BiteLee</h1>
          <p className="text-sm text-neutral-400">
            Track your macros and orders by signing in.
          </p>
          <GoogleLoginButton />
        </div>
      )}
    </main>
  );
}
