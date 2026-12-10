import { FormEvent, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { Button, Card, PasswordInput } from "@/components/ui";
import { authApi } from "@/services";
import { errMsg } from "@/lib/api";

const ResetPassword = () => {
  const [sp] = useSearchParams(); const nav = useNavigate();
  const [pw, setPw] = useState(""); const [pw2, setPw2] = useState(""); const [busy, setBusy] = useState(false);
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (pw !== pw2) return toast.error("Passwords do not match");
    setBusy(true);
    try { await authApi.reset(sp.get("token") || "", pw); toast.success("Password updated. Please log in."); nav("/login"); } catch (er) { toast.error(errMsg(er)); } finally { setBusy(false); }
  };
  return (
    <Card className="p-7"><h1 className="mb-4 text-2xl font-extrabold">Set a new password</h1>
      <form onSubmit={submit} className="space-y-4"><PasswordInput label="New password" minLength={8} required value={pw} onChange={(e) => setPw(e.target.value)} /><PasswordInput label="Confirm password" minLength={8} required value={pw2} onChange={(e) => setPw2(e.target.value)} /><Button full loading={busy}>Update password</Button></form>
      <Link to="/login" className="mt-5 block text-center text-sm font-semibold text-brand-700">Back to login</Link></Card>
  );
};
export default ResetPassword;
