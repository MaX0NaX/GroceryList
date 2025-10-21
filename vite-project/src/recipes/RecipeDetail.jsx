import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { apiDelete, apiGet } from "../utils/api";

const RecipeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const data = await apiGet(`/api/recipes/${id}`);
        setRecipe(data);
      } catch (e) {
        console.error(e?.message || e);
        setErr(e?.message || "Nepodařilo se načíst recept.");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const handleDelete = async () => {
    try {
      await apiDelete(`/api/recipes/${id}`);
      navigate("/recipes");
    } catch (e) {
      console.error(e?.message || e);
      alert(e?.message || "Nepodařilo se smazat recept.");
    }
  };

  if (loading) {
    return (
      <div className="container py-5">
        <div className="d-flex justify-content-center">
          <div className="spinner-border" role="status" aria-label="Načítání…" />
        </div>
      </div>
    );
  }

  if (err) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger">{err}</div>
        <Link to="/recipes" className="btn btn-outline-secondary">Zpět na seznam</Link>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="container py-4">
        <div className="alert alert-warning">Recept nenalezen.</div>
        <Link to="/recipes" className="btn btn-outline-secondary">Zpět na seznam</Link>
      </div>
    );
  }

  return (
  <div className="container py-4 py-sm-5">
    <div className="mb-3">
      <Link to="/recipes" className="btn btn-primary">
        <i className="bi bi-arrow-left me-2"></i>
        Zpět na seznam
      </Link>
    </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body">
          {recipe.tags?.length ? (
            <div className="mb-3 d-flex flex-wrap gap-1">
              {recipe.tags.map((t, i) => (
                <span key={i} className="badge text-bg-secondary">{t}</span>
              ))}
            </div>
          ) : null}

<div className="d-flex align-items-center justify-content-between mb-3">
        <h1 className="h3 mb-0">{recipe.name}</h1>
        <div className="d-flex gap-2">
          <Link to={`/recipes/edit/${recipe._id}`} className="btn btn-warning">
            <i className="bi bi-pencil me-2" /> Upravit
          </Link>
          <button className="btn btn-danger" onClick={() => setShowConfirm(true)}>
            <i className="bi bi-trash me-2" /> Odstranit
          </button>
        </div>
      </div>

          {recipe.description && (
            <>
              <h2 className="h5">Popis</h2>
              <p className="mb-4">{recipe.description}</p>
            </>
          )}

          {recipe.ingredients?.length ? (
            <>
              <h2 className="h5">Ingredience</h2>
              <ul className="mb-4">
                {recipe.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
              </ul>
            </>
          ) : null}

          {recipe.note && (
            <>
              <h2 className="h5">Poznámka</h2>
              <p className="mb-0" style={{ whiteSpace: "pre-wrap" }}>{recipe.note}</p>
            </>
          )}
        </div>
      </div>

      {showConfirm && (
        <>
          <div className="modal fade show" style={{ display: "block" }} role="dialog" aria-modal="true">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <h1 className="modal-title fs-5">Smazat recept</h1>
                  <button type="button" className="btn-close" onClick={() => setShowConfirm(false)} />
                </div>
                <div className="modal-body">
                  Opravdu chcete smazat <strong>{recipe.name}</strong>? Tuto akci nelze vrátit zpět.
                </div>
                <div className="modal-footer">
                  <button className="btn btn-secondary" onClick={() => setShowConfirm(false)}>Zrušit</button>
                  <button className="btn btn-danger" onClick={handleDelete}>
                    <i className="bi bi-trash me-2" /> Smazat
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show" />
        </>
      )}
    </div>
  );
};

export default RecipeDetail;
