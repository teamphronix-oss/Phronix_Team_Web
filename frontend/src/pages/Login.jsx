import { LogIn, LogOut, ShieldCheck } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import SectionHeading from "../components/SectionHeading";

export default function Login() {
  const { user, loading, loginWithGoogle, logout } = useAuth();
  const [searchParams] = useSearchParams();
  const signInFailed = searchParams.has("error") && !user;

  return (
    <div className="page-head-section section login-page">
      <div className="container login-page__inner">
        <SectionHeading
          center
          eyebrow="Account"
          title={user ? `Welcome, ${user.name?.split(" ")[0] || "back"}` : "Sign in to Phronix"}
          description={
            user
              ? "You're signed in and can request project downloads."
              : "Sign in with your Google account to request project downloads."
          }
        />

        <div className="card login-card">
          {loading ? (
            <p>Checking your session…</p>
          ) : user ? (
            <>
              {user.avatar && (
                <img src={user.avatar} alt="" className="login-card__avatar" referrerPolicy="no-referrer" />
              )}
              <p className="login-card__email">{user.email}</p>
              <button className="btn btn--outline btn--block" onClick={logout}>
                <LogOut size={16} /> Sign out
              </button>
            </>
          ) : (
            <>
              {signInFailed && (
                <p className="field-error login-card__error" role="alert">
                  Google sign-in didn't go through. Please try again.
                </p>
              )}
              <div className="login-card__icon"><ShieldCheck size={26} /></div>
              <button className="btn btn--gold btn--block" onClick={loginWithGoogle}>
                <LogIn size={16} /> Sign in with Google
              </button>
              <p className="login-card__note">
                We only use your Google account to verify who you are – never to post on your behalf.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
