import { Router } from "express";
import { body, validationResult } from "express-validator";
import db from "../database";
import { authenticateToken } from "../middlewares/auth.middleware";

const router = Router();
router.use(authenticateToken);

// GET - Obtener todos los planes de membresía
router.get("/plans", (req, res) => {
  db.all(
    "SELECT * FROM membership_plans WHERE is_active = 1 ORDER BY price ASC",
    [],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: "Database error" });
      }
      res.json(rows);
    }
  );
});

// POST - Crear un plan de membresía
router.post("/plans", (req, res) => {
  const {
    name,
    duration_days,
    price,
    description,
    features,
    is_active = true,
  } = req.body;

  db.run(
    `INSERT INTO membership_plans (name, duration_days, price, description, features, is_active)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      name,
      duration_days,
      price,
      description,
      JSON.stringify(features || []),
      is_active ? 1 : 0,
    ],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Error al crear plan" });
      }
      res
        .status(201)
        .json({ message: "Plan creado exitosamente", id: this.lastID });
    }
  );
});

// GET - Obtener membresías de clientes
router.get("/", (req, res) => {
  const { status, client_id } = req.query;

  let query = `
    SELECT cm.*, c.name as client_name, mp.name as plan_name
    FROM client_memberships cm
    JOIN clients c ON cm.client_id = c.id
    JOIN membership_plans mp ON cm.plan_id = mp.id
    WHERE 1=1
  `;
  const params: any[] = [];

  if (status) {
    query += " AND cm.status = ?";
    params.push(status);
  }

  if (client_id) {
    query += " AND cm.client_id = ?";
    params.push(client_id);
  }

  query += " ORDER BY cm.created_at DESC";

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Database error" });
    }
    res.json(rows);
  });
});

// POST - Asignar membresía a un cliente
router.post("/", (req, res) => {
  const {
    client_id,
    plan_id,
    start_date,
    end_date,
    status = "active",
    payment_status = "paid",
    amount_paid,
    payment_method,
    notes,
  } = req.body;

  db.run(
    `INSERT INTO client_memberships (
      client_id, plan_id, start_date, end_date, status,
      payment_status, amount_paid, payment_method, notes
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      client_id,
      plan_id,
      start_date,
      end_date,
      status,
      payment_status,
      amount_paid,
      payment_method,
      notes,
    ],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Error al asignar membresía" });
      }
      res
        .status(201)
        .json({ message: "Membresía asignada exitosamente", id: this.lastID });
    }
  );
});

// PUT - Actualizar membresía
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { status, payment_status, end_date, notes } = req.body;

  db.run(
    `UPDATE client_memberships SET
      status = ?, payment_status = ?, end_date = ?, notes = ?,
      updated_at = CURRENT_TIMESTAMP
    WHERE id = ?`,
    [status, payment_status, end_date, notes, id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Error al actualizar membresía" });
      }
      res.json({ message: "Membresía actualizada exitosamente" });
    }
  );
});

export default router;
