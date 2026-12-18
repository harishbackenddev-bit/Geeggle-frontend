import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { Button, Card, Input } from "@/components/ui";
import { authApi } from "@/services";
import { errMsg } from "@/lib/api";

const ForgotPassword = () => {
  const [email, setEmail] = useState(""); const [busy, setBusy] = useState(false); const [sent, setSent] = useState(false);
  const submit = async (e: FormEvent) => { e.preventDefault(); setBusy(true); try { await authApi.forgot(email); setSent(true); } catch (er) { toast.error(errMsg(er)); } finally { setBusy(false); } };
  return (
    <Card className="auth-card">
      <h2 className="auth-card__title">Forgot password?</h2>
      {sent ? <p className="auth-card__text">If an account exists for <b>{email}</b>, we've sent a reset link. It expires in 1 hour.</p> : (
        <form onSubmit={submit} className="form-stack"><p className="auth-card__text">Enter your email and we'll send you a reset link.</p><Input label="Email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /><Button full loading={busy}>Send reset link</Button></form>
      )}
      <Link to="/login" className="auth-card__back">Back to login</Link>
    </Card>
  );
};
export default ForgotPassword;
