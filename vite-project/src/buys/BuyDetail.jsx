import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { apiDelete, apiGet } from "../utils/api";

const BuyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [buy, setBuy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await apiGet(`/buys/${id}`);
        const payload = res?.data ?? res;
        if (!payload) {
          setErr("Nákup nenalezen.");
          return;
        }
        const items = Array.isArray(payload.items)
          ? payload.items
          : payload.items
          ? [payload.items]
          : [];
        setBuy({
          id: payload._id ?? payload.id,
          name: payload.name ?? "",
          description: payload.description ?? "",
          tags: payload.tags ?? [],
          items,
        });
      } catch (e) {
        setErr(e?.message || "Nepodařilo se načíst nákup.");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const handleDelete = async () => {
    try {
      await apiDelete(`/buys/${id}`);
      navigate("/buys");
    } catch (e) {
      alert(e?.message || "Nepodařilo se smazat nákup.");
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
        <Link to="/buys" className="btn btn-outline-secondary">Zpět na seznam</Link>
      </div>
    );
  }

  if (!buy) {
    return (
      <div className="container py-4">
        <div className="alert alert-warning">Nákup nenalezen.</div>
        <Link to="/buys" className="btn btn-outline-secondary">Zpět na seznam</Link>
      </div>
    );
  }

  const buyId = buy.id;

  return (
    <div className="container py-4 py-sm-5">
      <div className="mb-3">
        <Link to="/buys" className="btn btn-primary">
          <i className="bi bi-arrow-left me-2"></i>
          Zpět na seznam
        </Link>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body">
          {buy.tags?.length > 0 && (
            <div className="mb-3 d-flex flex-wrap gap-1">
              {buy.tags.map((t, i) => (
                <span key={i} className="badge text-bg-secondary">{t}</span>
              ))}
            </div>
          )}

          <div className="d-flex align-items-center justify-content-between mb-3">
            <h1 className="h3 mb-0">{buy.name || "Bez názvu"}</h1>
            <div className="d-flex gap-2">
              <Link to={`/buys/edit/${buyId}`} className="btn btn-warning">
                <i className="bi bi-pencil me-2" /> Upravit
              </Link>
              <button className="btn btn-danger" onClick={() => setShowConfirm(true)}>
                <i className="bi bi-trash me-2" /> Odstranit
              </button>
            </div>
          </div>

          {buy.description && (
            <>
              <h2 className="h5">Popis</h2>
              <p className="mb-4">{buy.description}</p>
            </>
          )}

          {buy.items?.length > 0 && (
            <>
              <h2 className="h5">Položky</h2>
              <ul className="mb-4">
                {buy.items.map((ing, i) => <li key={i}>{ing}</li>)}
              </ul>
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
                  <h1 className="modal-title fs-5">Smazat nákup</h1>
                  <button type="button" className="btn-close" onClick={() => setShowConfirm(false)} />
                </div>
                <div className="modal-body">
                  Opravdu chcete smazat <strong>{buy.name || "tento nákup"}</strong>? Tuto akci nelze vrátit zpět.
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

export default BuyDetail;
