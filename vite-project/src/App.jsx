import { BrowserRouter as Router, Link, Route, Routes, Navigate, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { clearToken, getUserFromToken, isLoggedIn } from "./utils/api";
import Login from "./pages/Login";
import Register from "./pages/Register";
import RequireAuth from "./components/RequireAuth";
import RecipeIndex from "./recipes/RecipeIndex";
import RecipeDetail from "./recipes/RecipeDetail";
import BuyIndex from "./buys/BuyIndex";
import BuyDetail from "./buys/BuyDetail";
import RecipeForm from "./recipes/RecipeForm";
import BuyForm from "./buys/BuyForm";

function AuthButtons() {
  const navigate = useNavigate();
  const user = getUserFromToken();
  const authed = isLoggedIn();
  return authed ? (
    <div className="d-flex align-items-center gap-2">
      {user?.email && <span className="text-body-secondary small">Přihlášen: {user.email}</span>}
      <button
        className="btn btn-outline-danger btn-sm"
        onClick={() => { clearToken(); navigate("/login"); }}
      >
        Odhlásit
      </button>
    </div>
  ) : (
    <div className="d-flex gap-2">
      <Link to="/login" className="btn btn-outline-primary btn-sm">Přihlásit</Link>
      <Link to="/register" className="btn btn-primary btn-sm">Registrovat</Link>
    </div>
  );
}

export function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg bg-body-tertiary shadow-sm mb-4">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/recipes">🍳 Moje Kuchařka</Link>
          <div className="collapse navbar-collapse ms-3" id="navbarMain">
            <ul className="navbar-nav me-auto gap-2">
              <li className="nav-item"><Link to="/recipes" className="nav-link">Recepty</Link></li>
              <li className="nav-item"><Link to="/buys" className="nav-link">Nákupy</Link></li>
            </ul>
            <AuthButtons />
          </div>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route index element={<Navigate to="/recipes" />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/recipes">
            <Route index element={<RecipeIndex />} />
            <Route path="show/:id" element={<RecipeDetail />} />
          </Route>
          <Route path="/buys">
            <Route index element={<BuyIndex />} />
            <Route path="show/:id" element={<BuyDetail />} />
          </Route>

          <Route element={<RequireAuth />}>
            <Route path="/recipes/create" element={<RecipeForm />} />
            <Route path="/recipes/edit/:id" element={<RecipeForm />} />
            <Route path="/buys/create" element={<BuyForm />} />
            <Route path="/buys/edit/:id" element={<BuyForm />} />
          </Route>
        </Routes>
      </div>

      {/* FOOTER … */}
    </Router>
  );
}

export default App;