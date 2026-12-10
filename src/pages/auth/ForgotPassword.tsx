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
    <Card className="p-7">
      <h1 className="text-2xl font-extrabold">Forgot password?</h1>
      {sent ? <p className="mt-3 text-sm text-ink-soft">If an account exists for <b>{email}</b>, we've sent a reset link. It expires in 1 hour.</p> : (
        <form onSubmit={submit} className="mt-4 space-y-4"><p className="text-sm text-ink-soft">Enter your email and we'll send you a reset link.</p><Input label="Email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /><Button full loading={busy}>Send reset link</Button></form>
      )}
      <Link to="/login" className="mt-5 block text-center text-sm font-semibold text-brand-700">Back to login</Link>
    </Card>
  );
};
export default ForgotPassword;
