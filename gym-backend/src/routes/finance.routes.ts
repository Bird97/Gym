import { Router } from "express";
import db from "../database";
import { authenticateToken } from "../middlewares/auth.middleware";

const router = Router();
router.use(authenticateToken);

// GET - Obtener todas las transacciones
router.get("/transactions", (req, res) => {
  const { type, category, start_date, end_date } = req.query;

  let query = "SELECT * FROM transactions WHERE 1=1";
  const params: any[] = [];

  if (type) {
    query += " AND type = ?";
    params.push(type);
  }

  if (category) {
    query += " AND category = ?";
    params.push(category);
  }

  if (start_date) {
    query += " AND transaction_date >= ?";
    params.push(start_date);
  }

  if (end_date) {
    query += " AND transaction_date <= ?";
    params.push(end_date);
  }

  query += " ORDER BY transaction_date DESC, created_at DESC";

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Database error" });
    }
    res.json(rows);
  });
});

// POST - Registrar transacción
router.post("/transactions", (req, res) => {
  const {
    type,
    category,
    amount,
    description,
    payment_method,
    reference_id,
    reference_type,
    transaction_date,
    created_by,
    notes,
  } = req.body;

  db.run(
    `INSERT INTO transactions (
      type, category, amount, description, payment_method,
      reference_id, reference_type, transaction_date, created_by, notes
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      type,
      category,
      amount,
      description,
      payment_method,
      reference_id,
      reference_type,
      transaction_date,
      created_by,
      notes,
    ],
    function (err) {
      if (err) {
        return res
          .status(500)
          .json({ error: "Error al registrar transacción" });
      }
      res
        .status(201)
        .json({
          message: "Transacción registrada exitosamente",
          id: this.lastID,
        });
    }
  );
});

// GET - Resumen financiero
router.get("/summary", (req, res) => {
  const { start_date, end_date } = req.query;

  let dateFilter = "";
  const params: any[] = [];

  if (start_date && end_date) {
    dateFilter = " AND transaction_date BETWEEN ? AND ?";
    params.push(start_date, end_date);
  }

  db.get(
    `SELECT 
      SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) as total_income,
      SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) as total_expenses,
      SUM(CASE WHEN type = 'income' THEN amount ELSE -amount END) as net_balance,
      COUNT(*) as total_transactions
    FROM transactions
    WHERE 1=1 ${dateFilter}`,
    params,
    (err, row) => {
      if (err) {
        return res.status(500).json({ error: "Database error" });
      }
      res.json(row);
    }
  );
});

// GET - Ingresos por categoría
router.get("/income-by-category", (req, res) => {
  const { start_date, end_date } = req.query;

  let dateFilter = "";
  const params: any[] = [];

  if (start_date && end_date) {
    dateFilter = " AND transaction_date BETWEEN ? AND ?";
    params.push(start_date, end_date);
  }

  db.all(
    `SELECT category, SUM(amount) as total
    FROM transactions
    WHERE type = 'income' ${dateFilter}
    GROUP BY category
    ORDER BY total DESC`,
    params,
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: "Database error" });
      }
      res.json(rows);
    }
  );
});

// GET - Gastos por categoría
router.get("/expenses-by-category", (req, res) => {
  const { start_date, end_date } = req.query;

  let dateFilter = "";
  const params: any[] = [];

  if (start_date && end_date) {
    dateFilter = " AND transaction_date BETWEEN ? AND ?";
    params.push(start_date, end_date);
  }

  db.all(
    `SELECT category, SUM(amount) as total
    FROM transactions
    WHERE type = 'expense' ${dateFilter}
    GROUP BY category
    ORDER BY total DESC`,
    params,
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: "Database error" });
      }
      res.json(rows);
    }
  );
});

// DELETE - Eliminar transacción
router.delete("/transactions/:id", (req, res) => {
  const { id } = req.params;

  db.run("DELETE FROM transactions WHERE id = ?", [id], function (err) {
    if (err) {
      return res.status(500).json({ error: "Error al eliminar transacción" });
    }
    res.json({ message: "Transacción eliminada exitosamente" });
  });
});

export default router;
