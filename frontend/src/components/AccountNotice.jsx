import { LogOut, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";

// Sits above the download cards: invites visitors to sign in when a download
// needs it, or shows who is signed in with a way to sign out.
export default function AccountNotice({ requiresLogin }) {
  const { user, loading, loginWithGoogle, logout } = useAuth();

  if (loading || (!user && !requiresLogin)) return null;

  return (
    <div className="notice notice--gold">
      <ShieldCheck size={18} />
      {user ? (
        <>
          <span>Signed in as {user.email}</span>
          <button type="button" className="btn btn--outline btn--sm" onClick={logout}>
            <LogOut size={14} /> Sign out
          </button>
        </>
      ) : (
        <>
          <span>Sign in with Google to request downloads that require an account.</span>
          <button type="button" className="btn btn--gold btn--sm" onClick={loginWithGoogle}>
            Sign in with Google
          </button>
        </>
      )}
    </div>
  );
}
