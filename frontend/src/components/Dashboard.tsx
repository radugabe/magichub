import { api } from "../api";
import { useEffect, useState } from "react";


export function Dashboard() {
  const [me, setMe] = useState<any>(null);
  const [error, setError] = useState("");
  const [coins, setCoins] = useState<any[] | null>(null);
  const [loadingCoins, setLoadingCoins] = useState(false);
  const [vs, setVs] = useState("usd");

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/api/auth/me");
        setMe(data);
      } catch {
        setError("Not logged in or token invalid.");
      }
    })();
  }, []);

  const loadCoins = async () => {
    setLoadingCoins(true);
    setCoins(null);
    try {
      const { data } = await api.get("/api/crypto/top", {
        params: { vs, perPage: 10, page: 1 },
      });
      setCoins(data.items);
    } catch (e) {
      setError("Failed to load coins.");
    } finally {
      setLoadingCoins(false);
    }
  };

  return (
    <div>
      <h2>Dashboard</h2>
      {error && <p style={{ color: "crimson" }}>{error}</p>}
      {me && (
        <>
          <p>
            <b>Logged in as:</b> {me.email} {me.name ? `(${me.name})` : ""}
          </p>

          <div style={{ display: "flex", gap: 8, alignItems: "center", margin: "12px 0" }}>
            <label>
              vs:
              <select value={vs} onChange={(e) => setVs(e.target.value)} style={{ marginLeft: 6 }}>
                <option value="usd">USD</option>
                <option value="eur">EUR</option>
              </select>
            </label>
            <button onClick={loadCoins} disabled={loadingCoins}>
              {loadingCoins ? "Loading…" : "Load Top 10 Coins"}
            </button>
          </div>

          {coins && (
            <div style={{ display: "grid", gap: 8 }}>
              {coins.map((c) => (
                <div key={c.id} style={{ display: "flex", gap: 12, alignItems: "center", border: "1px solid #eee", padding: 8, borderRadius: 8 }}>
                  <img src={c.image} alt={c.name} width={24} height={24} />
                  <div style={{ minWidth: 140 }}>
                    <strong>{c.name}</strong> ({c.symbol})
                  </div>
                  <div style={{ minWidth: 120 }}>
                    Price: {c.current_price} {vs.toUpperCase()}
                  </div>
                  <div style={{ minWidth: 140 }}>
                    24h: {c.price_change_percentage_24h?.toFixed?.(2)}%
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
      {!me && !error && <p>Loading user…</p>}
    </div>
  );
}
