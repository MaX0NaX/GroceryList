import React, {useEffect, useState} from "react";
import { apiGet } from "../utils/api";
import RecipeTable from "./RecipeTable";

const RecipeIndex = () => {
  const [recipes, setRecipes] = useState([]);
  const [needsLogin, setNeedsLogin] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const { data, unauthorized } = await apiGet("/recipes", { okOn401: true });
        if (unauthorized) {
          setRecipes([]);
          setNeedsLogin(true);
          return;
        }
        setRecipes(Array.isArray(data) ? data : []);
      } catch (e) {
        setErr(e.message || "Načtení selhalo.");
      }
    })();
  }, []);

  return (
    <div className="container">
      {needsLogin && (
        <div className="alert alert-info mt-3">
          Přihlas se, aby se ti zobrazily tvoje recepty.
        </div>
      )}
      {err && <div className="alert alert-danger mt-3">{err}</div>}
      <h1 className="h4 my-3">Seznam receptů</h1>
      <RecipeTable items={recipes} label="Recepty" />
    </div>
  );
};

export default RecipeIndex;
