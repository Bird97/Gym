import { Router } from "express";
import db from "../database";
import { authenticateToken } from "../middlewares/auth.middleware";

const router = Router();
router.use(authenticateToken);

// GET - Obtener todo el inventario
router.get("/", (req, res) => {
  const { category, low_stock } = req.query;

  let query = "SELECT * FROM inventory WHERE 1=1";
  const params: any[] = [];

  if (category) {
    query += " AND category = ?";
    params.push(category);
  }

  if (low_stock === "true") {
    query += " AND quantity <= min_stock";
  }

  query += " ORDER BY name ASC";

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Database error" });
    }
    res.json(rows);
  });
});

// POST - Agregar item al inventario
router.post("/", (req, res) => {
  const {
    name,
    category,
    quantity,
    unit,
    min_stock = 0,
    price = 0,
    supplier,
    last_purchase_date,
    notes,
  } = req.body;

  db.run(
    `INSERT INTO inventory (
      name, category, quantity, unit, min_stock, price, supplier, last_purchase_date, notes
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      name,
      category,
      quantity,
      unit,
      min_stock,
      price,
      supplier,
      last_purchase_date,
      notes,
    ],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Error al agregar item" });
      }
      res
        .status(201)
        .json({ message: "Item agregado exitosamente", id: this.lastID });
    }
  );
});

// PUT - Actualizar item del inventario
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const {
    name,
    category,
    quantity,
    unit,
    min_stock,
    price,
    supplier,
    last_purchase_date,
    notes,
  } = req.body;

  db.run(
    `UPDATE inventory SET
      name = ?, category = ?, quantity = ?, unit = ?, min_stock = ?,
      price = ?, supplier = ?, last_purchase_date = ?, notes = ?,
      updated_at = CURRENT_TIMESTAMP
    WHERE id = ?`,
    [
      name,
      category,
      quantity,
      unit,
      min_stock,
      price,
      supplier,
      last_purchase_date,
      notes,
      id,
    ],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Error al actualizar item" });
      }
      res.json({ message: "Item actualizado exitosamente" });
    }
  );
});

// DELETE - Eliminar item del inventario
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  db.run("DELETE FROM inventory WHERE id = ?", [id], function (err) {
    if (err) {
      return res.status(500).json({ error: "Error al eliminar item" });
    }
    res.json({ message: "Item eliminado exitosamente" });
  });
});

export default router;
