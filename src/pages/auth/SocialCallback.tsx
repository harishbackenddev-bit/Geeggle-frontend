import { useEffect, useRef } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Card } from "@/components/ui";
import { useSocialLogin } from "@/hooks/useSocialLogin";
import { authApi } from "@/services";
import { callbackUrl, takeRole, takeState } from "@/lib/social";
import toast from "react-hot-toast";

/** Landing page for Google (id_token in URL fragment) and LinkedIn (?code=) redirects. */
const SocialCallback = () => {
  const { provider } = useParams();
  const { run, picker, pending } = useSocialLogin();
  const started = useRef(false);
  const params = new URLSearchParams(provider === "google" ? window.location.hash.slice(1) : window.location.search.slice(1));
  const error = params.get("error_description") || params.get("error");
  const valid = (provider === "google" || provider === "linkedin") && !error;

  useEffect(() => {
    if (started.current || !valid) return;
    started.current = true;
    if (!takeState(params.get("state"))) { toast.error("Sign-in session expired, please try again"); window.location.replace("/login"); return; }
    const role = takeRole();
    window.history.replaceState(null, "", window.location.pathname);
    void run(() =>
      provider === "google"
        ? authApi.social("google", { idToken: params.get("id_token"), role })
        : authApi.social("linkedin", { code: params.get("code"), redirectUri: callbackUrl("linkedin"), role })
    ).then((ok) => { if (!ok) window.location.replace("/login"); });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (provider !== "google" && provider !== "linkedin") return <Navigate to="/login" replace />;
  return (
    <Card className="auth-card">
      <div className="auth-card__header">
        <h2>{error ? "Sign-in failed" : pending ? "One last step" : "Signing you in…"}</h2>
        <p>{error ? String(error) : pending ? "Tell us how you will use Geeggle" : "Please wait a moment"}</p>
      </div>
      {error ? <Link to="/login" className="link-btn link-btn--center">Back to login</Link> : picker}
    </Card>
  );
};
export default SocialCallback;
