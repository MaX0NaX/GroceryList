import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { apiGet, apiPost, apiPut } from "../utils/api";
import InputField from "../components/InputField";
import FlashMessage from "../components/FlashMessage";

const RecipeForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [recipe, setRecipe] = useState({
    name: "",
    ingredients: [""],
    note: ""
  });
  const [sentState, setSent] = useState(false);
  const [successState, setSuccess] = useState(false);
  const [errorState, setError] = useState(null);

  useEffect(() => {
    if (id) {
      apiGet("/recipes/" + id)
        .then((data) => {
          if (!Array.isArray(data.ingredients)) {
            data.ingredients = [data.ingredients || ""];
          }
          setRecipe(data);
        })
        .catch((e) => setError(e?.message || "Nepodařilo se načíst recept."));
    }
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      ...recipe,
      ingredients: recipe.ingredients.filter((i) => i.trim() !== ""),
    };

    (id ? apiPut("/recipes/" + id, payload) : apiPost("/recipes", payload))
      .then(() => {
        setSent(true);
        setSuccess(true);
        navigate("/recipes");
      })
      .catch((error) => {
        console.log(error.message);
        setError(error.message);
        setSent(true);
        setSuccess(false);
      });
  };

  const handleIngredientChange = (index, value) => {
    const updated = [...recipe.ingredients];
    updated[index] = value;
    setRecipe({ ...recipe, ingredients: updated });
  };

  const addIngredient = () => {
    setRecipe({ ...recipe, ingredients: [...recipe.ingredients, ""] });
  };

  const removeIngredient = (index) => {
    const next = recipe.ingredients.filter((_, i) => i !== index);
    setRecipe({ ...recipe, ingredients: next.length ? next : [""] });
  };

  return (
    <div className="container py-4 py-sm-5">
      <div className="mb-3">
        <Link to="/recipes" className="btn btn-primary">
          <i className="bi bi-arrow-left me-2" />
          Zpět na seznam
        </Link>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-header bg-body-tertiary">
          <h1 className="h5 mb-0">{id ? "Upravit recept" : "Vytvořit recept"}</h1>
        </div>

        <div className="card-body">
          {errorState && <div className="alert alert-danger">{errorState}</div>}
          {sentState && (
            <FlashMessage
              theme={successState ? "success" : ""}
              text={successState ? "Uložení receptu proběhlo úspěšně." : ""}
            />
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <InputField
                required={true}
                type="text"
                name="recipeName"
                min="3"
                label="Název"
                prompt="Zadejte celý název"
                value={recipe.name}
                handleChange={(e) => setRecipe({ ...recipe, name: e.target.value })}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Ingredience:</label>
              {recipe.ingredients.map((item, index) => (
                <div key={index} className="input-group mb-2">
                  <span className="input-group-text">{index + 1}.</span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder={`Ingredience č. ${index + 1}`}
                    value={item}
                    onChange={(e) => handleIngredientChange(index, e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-danger"
                    onClick={() => removeIngredient(index)}
                    title="Odstranit ingredienci"
                  >
                    <i className="bi bi-x-lg" />
                  </button>
                </div>
              ))}

              <div className="d-flex justify-content-end">
                <button
                  type="button"
                  className="btn btn-outline-primary btn-sm"
                  onClick={addIngredient}
                >
                  Přidat ingredienci
                </button>
              </div>
            </div>

            <div className="mb-3">
              <InputField
                required={true}
                type="text"
                name="note"
                min="3"
                label="Poznámka"
                prompt="Zadejte poznámku"
                value={recipe.note}
                handleChange={(e) => setRecipe({ ...recipe, note: e.target.value })}
              />
            </div>

            <div className="d-flex justify-content-end">
              <Link
              to={id ? `/recipes/show/${id}` : "/recipes"}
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

export default RecipeForm;
