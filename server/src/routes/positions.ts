import { Router } from "express";
import { pool } from "../db/pool";
import { requireAuth } from "../middleware/auth";
import type { AuthRequest } from "../middleware/auth";

const router = Router();

router.use(requireAuth);

// GET /api/positions — all positions for the logged-in user
router.get("/", async (req: AuthRequest, res) => {
  const result = await pool.query(
    "SELECT * FROM positions WHERE user_id = $1 ORDER BY created_at ASC",
    [req.user!.userId]
  );
  res.json(result.rows);
});

// POST /api/positions — add a new position
router.post("/", async (req: AuthRequest, res) => {
  const { ticker, shares, cost_basis } = req.body as {
    ticker: string;
    shares: number;
    cost_basis: number;
  };

  if (!ticker || shares == null || cost_basis == null) {
    res.status(400).json({ error: "ticker, shares, and cost_basis are required" });
    return;
  }

  const result = await pool.query(
    `INSERT INTO positions (user_id, ticker, shares, cost_basis, current_price)
     VALUES ($1, $2, $3, $4, $4) RETURNING *`,
    [req.user!.userId, ticker.toUpperCase(), shares, cost_basis]
  );
  res.status(201).json(result.rows[0]);
});

// PATCH /api/positions/:id/price — update current price
router.patch("/:id/price", async (req: AuthRequest, res) => {
  const { id } = req.params;
  const { current_price } = req.body as { current_price: number };

  const result = await pool.query(
    `UPDATE positions SET current_price = $1
     WHERE id = $2 AND user_id = $3 RETURNING *`,
    [current_price, id, req.user!.userId]
  );

  if (result.rowCount === 0) {
    res.status(404).json({ error: "Position not found" });
    return;
  }
  res.json(result.rows[0]);
});

// DELETE /api/positions/:id — remove a position
router.delete("/:id", async (req: AuthRequest, res) => {
  const { id } = req.params;

  const result = await pool.query(
    "DELETE FROM positions WHERE id = $1 AND user_id = $2 RETURNING id",
    [id, req.user!.userId]
  );

  if (result.rowCount === 0) {
    res.status(404).json({ error: "Position not found" });
    return;
  }
  res.json({ deleted: id });
});

export default router;
