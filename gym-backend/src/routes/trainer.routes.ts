import { Router } from "express";
import { body, validationResult } from "express-validator";
import db from "../database";
import { authenticateToken } from "../middlewares/auth.middleware";

const router = Router();

// Todas las rutas requieren autenticación
router.use(authenticateToken);

// GET - Obtener todos los entrenadores
router.get("/", (req, res) => {
  const { search, status, specialty } = req.query;

  let query = "SELECT * FROM trainers WHERE 1=1";
  const params: any[] = [];

  if (search) {
    query += " AND (name LIKE ? OR email LIKE ? OR specialty LIKE ?)";
    const searchPattern = `%${search}%`;
    params.push(searchPattern, searchPattern, searchPattern);
  }

  if (status) {
    query += " AND status = ?";
    params.push(status);
  }

  if (specialty) {
    query += " AND specialty = ?";
    params.push(specialty);
  }

  query += " ORDER BY created_at DESC";

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Database error" });
    }
    res.json(rows);
  });
});

// GET - Obtener un entrenador por ID
router.get("/:id", (req, res) => {
  const { id } = req.params;

  db.get("SELECT * FROM trainers WHERE id = ?", [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: "Database error" });
    }
    if (!row) {
      return res.status(404).json({ error: "Entrenador no encontrado" });
    }
    res.json(row);
  });
});

// POST - Crear un nuevo entrenador
router.post(
  "/",
  [
    body("name").notEmpty().withMessage("Nombre requerido"),
    body("email").isEmail().withMessage("Email inválido"),
    body("phone").notEmpty().withMessage("Teléfono requerido"),
    body("specialty").notEmpty().withMessage("Especialidad requerida"),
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
      specialty,
      certifications,
      session_rate = 0,
      monthly_rate = 0,
      active_clients = 0,
      rating = 0,
      status = "active",
      image,
    } = req.body;

    db.run(
      `INSERT INTO trainers (
        name, email, phone, specialty, certifications,
        session_rate, monthly_rate, active_clients, rating, status, image
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name,
        email,
        phone,
        specialty,
        JSON.stringify(certifications || []),
        session_rate,
        monthly_rate,
        active_clients,
        rating,
        status,
        image,
      ],
      function (err) {
        if (err) {
          if (err.message.includes("UNIQUE")) {
            return res.status(400).json({ error: "Email ya existe" });
          }
          return res.status(500).json({ error: "Error al crear entrenador" });
        }

        res.status(201).json({
          message: "Entrenador creado exitosamente",
          id: this.lastID,
        });
      }
    );
  }
);

// PUT - Actualizar un entrenador
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const {
    name,
    email,
    phone,
    specialty,
    certifications,
    session_rate,
    monthly_rate,
    active_clients,
    rating,
    status,
    image,
  } = req.body;

  db.run(
    `UPDATE trainers SET
      name = ?, email = ?, phone = ?, specialty = ?, certifications = ?,
      session_rate = ?, monthly_rate = ?, active_clients = ?, rating = ?,
      status = ?, image = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?`,
    [
      name,
      email,
      phone,
      specialty,
      JSON.stringify(certifications || []),
      session_rate,
      monthly_rate,
      active_clients,
      rating,
      status,
      image,
      id,
    ],
    function (err) {
      if (err) {
        return res
          .status(500)
          .json({ error: "Error al actualizar entrenador" });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: "Entrenador no encontrado" });
      }
      res.json({ message: "Entrenador actualizado exitosamente" });
    }
  );
});

// DELETE - Eliminar un entrenador
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  db.run("DELETE FROM trainers WHERE id = ?", [id], function (err) {
    if (err) {
      return res.status(500).json({ error: "Error al eliminar entrenador" });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: "Entrenador no encontrado" });
    }
    res.json({ message: "Entrenador eliminado exitosamente" });
  });
});

// GET - Obtener horarios de un entrenador
router.get("/:id/schedules", (req, res) => {
  const { id } = req.params;

  db.all(
    "SELECT * FROM trainer_schedules WHERE trainer_id = ? ORDER BY day_of_week, start_time",
    [id],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: "Database error" });
      }
      res.json(rows);
    }
  );
});

// POST - Agregar horario a un entrenador
router.post("/:id/schedules", (req, res) => {
  const { id } = req.params;
  const { day_of_week, start_time, end_time, is_available = true } = req.body;

  db.run(
    `INSERT INTO trainer_schedules (trainer_id, day_of_week, start_time, end_time, is_available)
     VALUES (?, ?, ?, ?, ?)`,
    [id, day_of_week, start_time, end_time, is_available ? 1 : 0],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Error al agregar horario" });
      }
      res.status(201).json({
        message: "Horario agregado exitosamente",
        id: this.lastID,
      });
    }
  );
});

// PUT - Actualizar horario de un entrenador
router.put("/schedules/:scheduleId", (req, res) => {
  const { scheduleId } = req.params;
  const { day_of_week, start_time, end_time, is_available } = req.body;

  db.run(
    `UPDATE trainer_schedules SET
      day_of_week = ?, start_time = ?, end_time = ?, is_available = ?
    WHERE id = ?`,
    [day_of_week, start_time, end_time, is_available ? 1 : 0, scheduleId],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Error al actualizar horario" });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: "Horario no encontrado" });
      }
      res.json({ message: "Horario actualizado exitosamente" });
    }
  );
});

// DELETE - Eliminar horario de un entrenador
router.delete("/schedules/:scheduleId", (req, res) => {
  const { scheduleId } = req.params;

  db.run(
    "DELETE FROM trainer_schedules WHERE id = ?",
    [scheduleId],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Error al eliminar horario" });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: "Horario no encontrado" });
      }
      res.json({ message: "Horario eliminado exitosamente" });
    }
  );
});

export default router;
