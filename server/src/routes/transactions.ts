import { Router } from "express";
import { pool } from "../db/pool";
import { requireAuth } from "../middleware/auth";
import type { AuthRequest } from "../middleware/auth";

const router = Router();

router.use(requireAuth);

// GET /api/transactions — all transactions for the logged-in user
router.get("/", async (req: AuthRequest, res) => {
    const result = await pool.query(
        "SELECT * FROM transactions WHERE user_id = $1 ORDER BY entry_date ASC",
        [req.user!.userId]
    );
    res.json(result.rows);
});

// POST /api/transactions — add a new transaction
router.post("/", async (req: AuthRequest, res) => {
    const { ticker, shares, trans_type, price, entry_date } = req.body as {
        ticker: string;
        shares: number;
        trans_type: string;
        price: number;
        entry_date: string;
    };

    if (!ticker || shares == null || price == null || entry_date == null || trans_type == null) {
        res.status(400).json({ error: "ticker, shares, price, entry date, and trans type are required" });
        return;
    }

    if (!["buy", "sell"].includes(trans_type)) {
        res.status(400).json({ error: "trans_type must be 'buy' or 'sell'" });
        return;
    }

    const result = await pool.query(
        `INSERT INTO transactions (user_id, ticker, trans_type,shares, price, entry_date)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
        [req.user!.userId, ticker.toUpperCase(), trans_type, shares, price, entry_date ]
    );
    res.status(201).json(result.rows[0]);
});

// DELETE /api/transactions/:id — remove a transaction
router.delete("/:id", async (req: AuthRequest, res) => {
    const { id } = req.params;

    const result = await pool.query(
        "DELETE FROM transactions WHERE id = $1 AND user_id = $2 RETURNING id",
        [id, req.user!.userId]
    );

    if (result.rowCount === 0) {
        res.status(404).json({ error: "Transaction not found" });
        return;
    }
    res.json({ deleted: id });
});


export default router;
