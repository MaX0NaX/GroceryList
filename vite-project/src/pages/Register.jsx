import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiPost } from "../utils/api";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr(""); setOk(""); setLoading(true);
    try {
      await apiPost("/auth/register", { email, password });
      setOk("Registrace proběhla úspěšně. Můžeš se přihlásit.");
      setTimeout(()=>navigate("/login"), 800);
    } catch (e) {
      setErr(e.message || "Registrace selhala.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4 py-sm-5" style={{ maxWidth: 440 }}>
      <h1 className="h4 mb-3">Registrace</h1>
      {err && <div className="alert alert-danger">{err}</div>}
      {ok && <div className="alert alert-success">{ok}</div>}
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
          {loading ? "Registruji…" : "Registrovat"}
        </button>
      </form>
      <div className="text-center mt-3">
        Už máš účet? <Link to="/login">Přihlásit</Link>
      </div>
    </div>
  );
}
