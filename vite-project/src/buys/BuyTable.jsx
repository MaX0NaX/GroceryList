import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";

export default function BuyTable({ label = "Nákupy", items = [] }) {
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("name-asc");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = q ? items.filter((r) => r.name?.toLowerCase().includes(q)) : [...items];

    switch (sortBy) {
      case "name-desc":
        list.sort((a, b) => (b.name || "").localeCompare(a.name || ""));
        break;
      case "name-asc":
      default:
        list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
        break;
    }
    return list;
  }, [items, query, sortBy]);

  return (
    <div className="container py-4 py-sm-5">
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4 p-md-5">
          <div className="d-flex flex-column flex-lg-row align-items-start align-items-lg-center justify-content-between gap-3 w-100">
            <div className="w-100">
              <h1 className="h3 fw-bold mb-1">{label}</h1>
              <span className="fw-semibold">{items.length}</span> nákupů

              <div className="d-flex justify-content-start mt-3">
                <Link to="/buys/create" className="btn btn-outline-primary" style={{ width: 180 }}>
                  <i className="bi bi-plus-lg me-2" />
                  Nový nákup
                </Link>
              </div>
            </div>

            <div className="d-flex justify-content-end gap-2 flex-wrap w-100 w-lg-auto">
              <select
                className="form-select form-select-lg"
                aria-label="Řazení"
                style={{ width: 220 }}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="name-asc">Název A→Z</option>
                <option value="name-desc">Název Z→A</option>
              </select>
            </div>
          </div>
        </div>
      </div>

            <div className="text-center rounded bg-white">
                <h2 className="h5 m-3 py-2 ">Seznam nákupů</h2>
                <hr className="border-3" />
            </div>

      {filtered.length === 0 ? (
        <div className="card border-0 shadow-sm">
          <div className="card-body text-center py-5">
            <div className="display-6 mb-2">🛒</div>
            <p className="text-body-secondary mb-3">
              Nic k zobrazení.
            </p>
            <Link to="/buys/create" className="btn btn-primary">
              Přidat nákup
            </Link>
          </div>
        </div>
      ) : (
        <div className="row g-3">
          {filtered.map((item, i) => {
            const rid = item._id ?? item.id;
            const itemsList = Array.isArray(item.items)
              ? item.items
              : item.items
              ? [item.items]
              : [];
            const preview = itemsList.slice(0, 6);
            const more = itemsList.length - preview.length;

            return (
              <div className="col-12 col-sm-6 col-lg-4" key={item._id ?? item.id ?? i}>
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h3 className="h6 mb-0">{item.name}</h3>
                      <span className="badge text-bg-secondary" title="Počet položek">
                        {itemsList.length}
                      </span>
                    </div>

                    {item.tags?.length ? (
                      <div className="mb-2 d-flex flex-wrap gap-1">
                        {item.tags.slice(0, 3).map((t, idx) => (
                          <span
                            key={idx}
                            className="badge text-bg-primary-subtle text-primary-emphasis border border-primary-subtle"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    ) : null}

                    <ul className="list-unstyled small mb-0">
                      {preview.map((it, idx) => (
                        <li key={idx} className="d-flex align-items-center gap-2">
                          <i className="bi bi-dot" aria-hidden="true" />
                          <span className="text-body-secondary">{it}</span>
                        </li>
                      ))}
                      {more > 0 && (
                        <li className="text-body-tertiary">+ {more} dalších položek</li>
                      )}
                    </ul>

                    {rid != null && <Link to={`/buys/show/${rid}`} className="stretched-link" />}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="card border-0 shadow-sm mt-4">
        <div className="card-body d-flex flex-column flex-sm-row align-items-start align-items-sm-center justify-content-between gap-2">
          <div>
            <div className="fw-semibold">Sdílet nákup</div>
            <div className="text-body-secondary">Vytvoř odkaz a plánujte společně.</div>
          </div>
          <button type="button" className="btn btn-outline-primary">
            <i className="bi bi-share me-2" />
            Sdílet kolekci
          </button>
        </div>
      </div>
    </div>
  );
}
