import React, {useEffect, useState} from "react";
import { apiGet } from "../utils/api";
import BuyTable from "./BuyTable";

const BuyIndex = () => {
  const [buys, setBuys] = useState([]);
  const [needsLogin, setNeedsLogin] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const { data, unauthorized } = await apiGet("/buys", { okOn401: true });
        if (unauthorized) {
          setBuys([]);
          setNeedsLogin(true);
          return;
        }
        setBuys(Array.isArray(data) ? data : []);
      } catch (e) {
        setErr(e.message || "Načtení selhalo.");
      }
    })();
  }, []);

  return (
    <div className="container">
      {needsLogin && (
        <div className="alert alert-info mt-3">
          Přihlas se, aby se ti zobrazily tvoje nákupní seznamy.
        </div>
      )}
      {err && <div className="alert alert-danger mt-3">{err}</div>}
      <h1 className="h4 my-3">Seznam receptů</h1>
      <BuyTable items={buys} label="Nákupy" />
    </div>
  );
};

export default BuyIndex;
