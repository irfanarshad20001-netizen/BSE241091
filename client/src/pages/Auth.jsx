import { useState } from "react";
import { ArrowLeft, Sparkles } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useAppContext } from "../context/AppContext.jsx";
import api, { getErrorMessage } from "../lib/api.js";

export default function Auth() {
  const [searchParams] = useSearchParams();
  const [isRegister, setIsRegister] = useState(searchParams.get("mode") === "signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const { signIn } = useAppContext();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const { data } = await api.post(isRegister ? "/api/user/register" : "/api/user/login", {
        ...(isRegister ? { name } : {}),
        email,
        password,
      });
      signIn(data.token, data.user);
      toast.success(isRegister ? "Your account is ready!" : "Welcome back!");
      navigate("/create", { replace: true });
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="page-shell">
      <div className="auth-card">
        <Link className="text-link" to="/"><ArrowLeft size={14} /> Back to Imagify</Link>
        <div className="step-icon" style={{ marginTop: 25 }}><Sparkles size={20} /></div>
        <h1>{isRegister ? "Create your account" : "Welcome back"}</h1>
        <p>{isRegister ? "Start making your ideas real. Your first five image credits are on us." : "Sign in to pick up where your imagination left off."}</p>
        <form onSubmit={handleSubmit}>
          {isRegister && <label className="form-field">Your name<input autoComplete="name" required maxLength={70} value={name} onChange={(event) => setName(event.target.value)} placeholder="Ada Lovelace" /></label>}
          <label className="form-field">Email address<input type="email" autoComplete="email" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" /></label>
          <label className="form-field">Password<input type="password" autoComplete={isRegister ? "new-password" : "current-password"} required minLength={8} maxLength={128} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 8 characters" /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-primary" type="submit" disabled={submitting}>{submitting ? "Please wait…" : isRegister ? "Create account" : "Log in"}</button>
        </form>
        <p className="auth-switch">{isRegister ? "Already have an account?" : "New to Imagify?"}{" "}
          <button type="button" className="inline-link" onClick={() => { setIsRegister(!isRegister); setError(""); }}>
            {isRegister ? "Log in" : "Create an account"}
          </button>
        </p>
      </div>
    </section>
  );
}
