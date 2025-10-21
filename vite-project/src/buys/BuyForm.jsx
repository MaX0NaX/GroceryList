import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { apiGet, apiPost, apiPut } from "../utils/api";
import InputField from "../components/InputField";
import FlashMessage from "../components/FlashMessage";

const BuyForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [buy, setBuy] = useState({
    name: "",
    items: [""],
  });
  const [sentState, setSent] = useState(false);
  const [successState, setSuccess] = useState(false);
  const [errorState, setError] = useState(null);

 useEffect(() => {
  if (!id || id === "undefined") return;
  (async () => {
    try {
      const res = await apiGet(`/buys/${id}`);
      const payload = res?.data ?? res;
      const items = Array.isArray(payload.items)
        ? payload.items
        : [payload.items ?? ""];

      setBuy({
        name: payload.name ?? "",
        items: items.map(v => v ?? ""),
      });
    } catch (e) {
      setError(e?.message || "Nepodařilo se načíst nákup.");
    }
  })();
}, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      ...buy,
      items: buy.items.filter((i) => i.trim() !== ""),
    };

    (id ? apiPut("/buys/" + id, payload) : apiPost("/buys", payload))
      .then(() => {
        setSent(true);
        setSuccess(true);
        navigate("/buys");
      })
      .catch((error) => {
        console.log(error.message);
        setError(error.message);
        setSent(true);
        setSuccess(false);
      });
  };

  const handleItemChange = (index, value) => {
    const updated = [...buy.items];
    updated[index] = value;
    setBuy({ ...buy, items: updated });
  };

  const addItem = () => {
    setBuy({ ...buy, items: [...buy.items, ""] });
  };

  const removeItem = (index) => {
    const next = buy.items.filter((_, i) => i !== index);
    setBuy({ ...buy, items: next.length ? next : [""] });
  };

  return (
    <div className="container py-4 py-sm-5">
      <div className="mb-3">
        <Link to="/buys" className="btn btn-primary">
          <i className="bi bi-arrow-left me-2" />
          Zpět na seznam
        </Link>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-header bg-body-tertiary">
          <h1 className="h5 mb-0">{id ? "Upravit nákup" : "Vytvořit nákup"}</h1>
        </div>

        <div className="card-body">
          {errorState && <div className="alert alert-danger">{errorState}</div>}
          {sentState && (
            <FlashMessage
              theme={successState ? "success" : ""}
              text={successState ? "Uložení nákupu proběhlo úspěšně." : ""}
            />
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <InputField
                required={true}
                type="text"
                name="buyName"
                min="3"
                label="Název"
                prompt="Zadejte celý název"
                value={buy.name}
                handleChange={(e) => setBuy({ ...buy, name: e.target.value })}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Položky:</label>
              {buy.items.map((item, index) => (
                <div key={index} className="input-group mb-2">
                  <span className="input-group-text">{index + 1}.</span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder={`Položka č. ${index + 1}`}
                    value={item}
                    onChange={(e) => handleItemChange(index, e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-danger"
                    onClick={() => removeItem(index)}
                    title="Odstranit položku"
                  >
                    <i className="bi bi-x-lg" />
                  </button>
                </div>
              ))}

              <div className="d-flex justify-content-end">
                <button
                  type="button"
                  className="btn btn-outline-primary btn-sm"
                  onClick={addItem}
                >
                  Přidat položku
                </button>
              </div>
            </div>

            <div className="d-flex justify-content-end">
              <Link
              to={id ? `/buys/show/${id}` : "/buys"}
              className="btn btn-outline-secondary">
              Zrušit
            </Link>
              <input type="submit" className="btn ms-1 btn-primary" value="Uložit" />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BuyForm;