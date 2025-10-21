import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";

export default function RecipeTable({ label = "Recepty", items = [] }) {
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
        <div className="d-flex flex-column flex-lg-row align-items-start align-items-lg-center justify-content-between gap-3">
          <div>
            <h1 className="h3 fw-bold mb-1">{label}</h1>
            <span className="fw-semibold">{items.length}</span> receptů

            <div className="d-flex justify-content-end mt-3">
              <Link to="/recipes/create" className="btn btn-outline-primary" style={{ width: "180px" }}>
                <i className="bi bi-plus-lg me-2" />
                Nový recept
              </Link>
            </div>
          </div>

          <div className="d-flex justify-content-end gap-2 mb-2 flex-wrap w-100 w-lg-auto">
            <div className="position-relative">
              <input
                type="text"
                className="form-control form-control-lg pe-5"
                placeholder="Hledat recept…"
                style={{ width: "220px" }}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <i className="bi bi-search position-absolute top-50 end-0 translate-middle-y pe-3 text-body-tertiary" />
            </div>

            <select
              className="form-select form-select-lg"
              aria-label="Řazení"
              style={{ width: "220px" }}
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

   

<div className="card border-0 shadow-sm">
  {filtered.length === 0 ? (
    <div className="card-body text-center py-5">
      <div className="display-6 mb-2">🍳</div>
      <p className="text-body-secondary mb-3">
        Nic k zobrazení.
      </p>
      <Link to="/recipes/create" className="btn btn-primary">
        Přidat recept
      </Link>
    </div>
  ) : (
    <>

      <div className="text-center m-3">
        <h2 className="h5 mb-2">Seznam receptů</h2>
        <hr className="border-3" />
      </div>

      <ul className="list-group list-group-flush">
        {filtered.map((item, i) => {
          const rid = String(item._id ?? item.id);
          return (
            <li key={item._id ?? item.id ?? i} className="list-group-item p-0">
              <Link
                to={`/recipes/show/${rid}`}
                className="d-flex align-items-center justify-content-between gap-3 text-decoration-none px-3 px-md-4 py-3 list-group-item-action"
              >
                <div className="d-flex flex-column flex-sm-row align-items-sm-center gap-2">
                  <span className="fw-semibold">{item.name}</span>
                  {item.tags?.length ? (
                    <span className="d-flex flex-wrap gap-1">
                      {item.tags.slice(0, 3).map((t, idx) => (
                        <span
                          key={idx}
                          className="badge text-bg-primary-subtle text-primary-emphasis border border-primary-subtle"
                        >
                          {t}
                        </span>
                      ))}
                    </span>
                  ) : null}
                </div>
                <i className="bi bi-chevron-right text-body-tertiary" aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  )}
</div>


      <div className="card border-0 shadow-sm mt-4">
        <div className="card-body d-flex flex-column flex-sm-row align-items-start align-items-sm-center justify-content-between gap-2">
          <div>
            <div className="fw-semibold">Sdílet recepty</div>
            <div className="text-body-secondary">Vytvoř odkaz a pozvi ostatní do své kuchařky.</div>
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

