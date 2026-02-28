import { Router } from "express";
import { body, validationResult } from "express-validator";
import db from "../database";
import { authenticateToken } from "../middlewares/auth.middleware";

const router = Router();

// Todas las rutas requieren autenticación
router.use(authenticateToken);

// GET - Obtener todos los clientes
router.get("/", (req, res) => {
  const { search, status } = req.query;

  let query = "SELECT * FROM clients WHERE 1=1";
  const params: any[] = [];

  if (search) {
    query += " AND (name LIKE ? OR email LIKE ? OR phone LIKE ?)";
    const searchPattern = `%${search}%`;
    params.push(searchPattern, searchPattern, searchPattern);
  }

  if (status) {
    query += " AND status = ?";
    params.push(status);
  }

  query += " ORDER BY created_at DESC";

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Database error" });
    }
    res.json(rows);
  });
});

// GET - Obtener un cliente por ID
router.get("/:id", (req, res) => {
  const { id } = req.params;

  db.get("SELECT * FROM clients WHERE id = ?", [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: "Database error" });
    }
    if (!row) {
      return res.status(404).json({ error: "Cliente no encontrado" });
    }
    res.json(row);
  });
});

// POST - Crear un nuevo cliente
router.post(
  "/",
  [
    body("name").notEmpty().withMessage("Nombre requerido"),
    body("email").isEmail().withMessage("Email inválido"),
    body("phone").notEmpty().withMessage("Teléfono requerido"),
    body("join_date").notEmpty().withMessage("Fecha de ingreso requerida"),
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      name,
      email,
      phone,
      date_of_birth,
      gender,
      address,
      emergency_contact,
      emergency_phone,
      health_issues,
      has_health_issues,
      join_date,
      status = "active",
      notes,
    } = req.body;

    db.run(
      `INSERT INTO clients (
        name, email, phone, date_of_birth, gender, address,
        emergency_contact, emergency_phone, health_issues,
        has_health_issues, join_date, status, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name,
        email,
        phone,
        date_of_birth,
        gender,
        address,
        emergency_contact,
        emergency_phone,
        health_issues,
        has_health_issues ? 1 : 0,
        join_date,
        status,
        notes,
      ],
      function (err) {
        if (err) {
          if (err.message.includes("UNIQUE")) {
            return res.status(400).json({ error: "Email ya existe" });
          }
          return res.status(500).json({ error: "Error al crear cliente" });
        }

        res.status(201).json({
          message: "Cliente creado exitosamente",
          id: this.lastID,
        });
      }
    );
  }
);

// PUT - Actualizar un cliente
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const {
    name,
    email,
    phone,
    date_of_birth,
    gender,
    address,
    emergency_contact,
    emergency_phone,
    health_issues,
    has_health_issues,
    status,
    notes,
  } = req.body;

  db.run(
    `UPDATE clients SET
      name = ?, email = ?, phone = ?, date_of_birth = ?, gender = ?,
      address = ?, emergency_contact = ?, emergency_phone = ?,
      health_issues = ?, has_health_issues = ?, status = ?, notes = ?,
      updated_at = CURRENT_TIMESTAMP
    WHERE id = ?`,
    [
      name,
      email,
      phone,
      date_of_birth,
      gender,
      address,
      emergency_contact,
      emergency_phone,
      health_issues,
      has_health_issues ? 1 : 0,
      status,
      notes,
      id,
    ],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Error al actualizar cliente" });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: "Cliente no encontrado" });
      }
      res.json({ message: "Cliente actualizado exitosamente" });
    }
  );
});

// DELETE - Eliminar un cliente
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  db.run("DELETE FROM clients WHERE id = ?", [id], function (err) {
    if (err) {
      return res.status(500).json({ error: "Error al eliminar cliente" });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: "Cliente no encontrado" });
    }
    res.json({ message: "Cliente eliminado exitosamente" });
  });
});

// GET - Obtener membresías de un cliente
router.get("/:id/memberships", (req, res) => {
  const { id } = req.params;

  db.all(
    `SELECT cm.*, mp.name as plan_name, mp.duration_days
     FROM client_memberships cm
     JOIN membership_plans mp ON cm.plan_id = mp.id
     WHERE cm.client_id = ?
     ORDER BY cm.created_at DESC`,
    [id],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: "Database error" });
      }
      res.json(rows);
    }
  );
});

export default router;
