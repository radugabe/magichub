import { Router } from "express";
import axios from "axios";
import { checkLogin } from "../auth/middleware";

export const cryptoRouter = Router();

// GET /api/crypto/top?vs=usd&perPage=10&page=1
// Returneaza top monede dupa market cap, prin CoinGecko

cryptoRouter.get("/top", checkLogin, async (req, res) => {
  const vs = String(req.query.vs || "usd");
  const perPage = Number(req.query.perPage || 10);
  const page = Number(req.query.page || 1);

  try {
    const { data } = await axios.get<any[]>(
    "https://api.coingecko.com/api/v3/coins/markets",
    {
        params: {
        vs_currency: vs,
        order: "market_cap_desc",
        per_page: perPage,
        page,
        sparkline: false,
        price_change_percentage: "24h",
        },
        timeout: 10_000,
    }
    );

    const trimmed = data.map((c: any) => ({
      id: c.id,
      symbol: c.symbol.toUpperCase(),
      name: c.name,
      image: c.image,
      current_price: c.current_price,
      market_cap: c.market_cap,
      price_change_24h: c.price_change_24h,
      price_change_percentage_24h: c.price_change_percentage_24h,
    }));

    res.json({ vs, page, perPage, items: trimmed });
  } catch (err: any) {
    const status = err?.response?.status || 500;
    res.status(status).json({ error: "CoinGecko error", details: err?.message });
  }
});
