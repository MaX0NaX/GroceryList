import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { apiPost, setToken } from "../utils/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const backTo = location.state?.from?.pathname || "/recipes";

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr(""); setLoading(true);
    try {
      const res = await apiPost("/auth/login", { email, password });
      const token = res?.token ?? res?.data?.token;
      if (token) {
        setToken(token);
        navigate(backTo, { replace: true });
      } else {
        setErr("Server nevrátil token.");
      }
    } catch (e) {
      setErr(e.message || "Přihlášení selhalo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4 py-sm-5" style={{ maxWidth: 440 }}>
      <h1 className="h4 mb-3">Přihlášení</h1>
      {err && <div className="alert alert-danger">{err}</div>}
      <form onSubmit={onSubmit} noValidate>
        <div className="mb-3">
          <label className="form-label">E-mail</label>
          <input type="email" className="form-control" value={email}
                 onChange={(e)=>setEmail(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Heslo</label>
          <input type="password" className="form-control" value={password}
                 onChange={(e)=>setPassword(e.target.value)} required />
        </div>
        <button className="btn btn-primary w-100" disabled={loading}>
          {loading ? "Přihlašuji…" : "Přihlásit"}
        </button>
      </form>
      <div className="text-center mt-3">
        Nemáš účet? <Link to="/register">Registrovat</Link>
      </div>
    </div>
  );
}
