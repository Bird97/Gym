import { Router } from "express";
import db from "../database";
import { authenticateToken } from "../middlewares/auth.middleware";

const router = Router();
router.use(authenticateToken);

// GET - Obtener todas las máquinas
router.get("/", (req, res) => {
  const { category, status } = req.query;

  let query = "SELECT * FROM machines WHERE 1=1";
  const params: any[] = [];

  if (category) {
    query += " AND category = ?";
    params.push(category);
  }

  if (status) {
    query += " AND status = ?";
    params.push(status);
  }

  query += " ORDER BY name ASC";

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Database error" });
    }
    res.json(rows);
  });
});

// POST - Agregar máquina
router.post("/", (req, res) => {
  const {
    name,
    category,
    brand,
    model,
    purchase_date,
    purchase_price,
    status = "operational",
    last_maintenance_date,
    next_maintenance_date,
    maintenance_notes,
    location,
    serial_number,
  } = req.body;

  db.run(
    `INSERT INTO machines (
      name, category, brand, model, purchase_date, purchase_price,
      status, last_maintenance_date, next_maintenance_date,
      maintenance_notes, location, serial_number
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      name,
      category,
      brand,
      model,
      purchase_date,
      purchase_price,
      status,
      last_maintenance_date,
      next_maintenance_date,
      maintenance_notes,
      location,
      serial_number,
    ],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Error al agregar máquina" });
      }
      res
        .status(201)
        .json({ message: "Máquina agregada exitosamente", id: this.lastID });
    }
  );
});

// PUT - Actualizar máquina
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const {
    name,
    category,
    brand,
    model,
    purchase_date,
    purchase_price,
    status,
    last_maintenance_date,
    next_maintenance_date,
    maintenance_notes,
    location,
    serial_number,
  } = req.body;

  db.run(
    `UPDATE machines SET
      name = ?, category = ?, brand = ?, model = ?, purchase_date = ?,
      purchase_price = ?, status = ?, last_maintenance_date = ?,
      next_maintenance_date = ?, maintenance_notes = ?, location = ?,
      serial_number = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?`,
    [
      name,
      category,
      brand,
      model,
      purchase_date,
      purchase_price,
      status,
      last_maintenance_date,
      next_maintenance_date,
      maintenance_notes,
      location,
      serial_number,
      id,
    ],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Error al actualizar máquina" });
      }
      res.json({ message: "Máquina actualizada exitosamente" });
    }
  );
});

// DELETE - Eliminar máquina
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  db.run("DELETE FROM machines WHERE id = ?", [id], function (err) {
    if (err) {
      return res.status(500).json({ error: "Error al eliminar máquina" });
    }
    res.json({ message: "Máquina eliminada exitosamente" });
  });
});

// GET - Obtener historial de mantenimiento
router.get("/:id/maintenance", (req, res) => {
  const { id } = req.params;

  db.all(
    "SELECT * FROM machine_maintenance WHERE machine_id = ? ORDER BY maintenance_date DESC",
    [id],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: "Database error" });
      }
      res.json(rows);
    }
  );
});

// POST - Registrar mantenimiento
router.post("/:id/maintenance", (req, res) => {
  const { id } = req.params;
  const {
    maintenance_date,
    maintenance_type,
    description,
    cost = 0,
    performed_by,
    next_maintenance_date,
  } = req.body;

  db.run(
    `INSERT INTO machine_maintenance (
      machine_id, maintenance_date, maintenance_type, description,
      cost, performed_by, next_maintenance_date
    ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      maintenance_date,
      maintenance_type,
      description,
      cost,
      performed_by,
      next_maintenance_date,
    ],
    function (err) {
      if (err) {
        return res
          .status(500)
          .json({ error: "Error al registrar mantenimiento" });
      }

      // Actualizar fecha de último mantenimiento en la máquina
      db.run(
        "UPDATE machines SET last_maintenance_date = ?, next_maintenance_date = ? WHERE id = ?",
        [maintenance_date, next_maintenance_date, id]
      );

      res
        .status(201)
        .json({
          message: "Mantenimiento registrado exitosamente",
          id: this.lastID,
        });
    }
  );
});

export default router;
