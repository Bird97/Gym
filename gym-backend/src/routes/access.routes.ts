import { Router } from "express";
import db from "../database";
import { authenticateToken } from "../middlewares/auth.middleware";

const router = Router();
router.use(authenticateToken);

// GET - Obtener registros de acceso
router.get("/", (req, res) => {
  const { client_id, date } = req.query;

  let query = `
    SELECT al.*, c.name as client_name, c.email as client_email
    FROM access_logs al
    JOIN clients c ON al.client_id = c.id
    WHERE 1=1
  `;
  const params: any[] = [];

  if (client_id) {
    query += " AND al.client_id = ?";
    params.push(client_id);
  }

  if (date) {
    query += " AND DATE(al.entry_time) = ?";
    params.push(date);
  }

  query += " ORDER BY al.entry_time DESC LIMIT 100";

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Database error" });
    }
    res.json(rows);
  });
});

// POST - Registrar entrada
router.post("/entry", (req, res) => {
  const { client_id, entry_time, notes } = req.body;

  db.run(
    "INSERT INTO access_logs (client_id, entry_time, notes) VALUES (?, ?, ?)",
    [client_id, entry_time || new Date().toISOString(), notes],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Error al registrar entrada" });
      }
      res
        .status(201)
        .json({ message: "Entrada registrada exitosamente", id: this.lastID });
    }
  );
});

// PUT - Registrar salida
router.put("/exit/:id", (req, res) => {
  const { id } = req.params;
  const { exit_time } = req.body;

  const exitTimeValue = exit_time || new Date().toISOString();

  // Primero obtener la entrada para calcular la duración
  db.get(
    "SELECT entry_time FROM access_logs WHERE id = ?",
    [id],
    (err, row: any) => {
      if (err) {
        return res.status(500).json({ error: "Database error" });
      }
      if (!row) {
        return res.status(404).json({ error: "Registro no encontrado" });
      }

      const entryTime = new Date(row.entry_time);
      const exitTimeDate = new Date(exitTimeValue);
      const durationMinutes = Math.round(
        (exitTimeDate.getTime() - entryTime.getTime()) / (1000 * 60)
      );

      db.run(
        "UPDATE access_logs SET exit_time = ?, duration_minutes = ? WHERE id = ?",
        [exitTimeValue, durationMinutes, id],
        function (err) {
          if (err) {
            return res.status(500).json({ error: "Error al registrar salida" });
          }
          res.json({
            message: "Salida registrada exitosamente",
            duration_minutes: durationMinutes,
          });
        }
      );
    }
  );
});

// GET - Clientes actualmente en el gimnasio
router.get("/active", (req, res) => {
  db.all(
    `SELECT al.*, c.name as client_name, c.email as client_email
    FROM access_logs al
    JOIN clients c ON al.client_id = c.id
    WHERE al.exit_time IS NULL
    ORDER BY al.entry_time DESC`,
    [],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: "Database error" });
      }
      res.json(rows);
    }
  );
});

// GET - Estadísticas de acceso
router.get("/stats", (req, res) => {
  const { date } = req.query;
  const targetDate = date || new Date().toISOString().split("T")[0];

  db.get(
    `SELECT 
      COUNT(*) as total_visits,
      COUNT(DISTINCT client_id) as unique_clients,
      AVG(duration_minutes) as avg_duration,
      MAX(duration_minutes) as max_duration
    FROM access_logs
    WHERE DATE(entry_time) = ?`,
    [targetDate],
    (err, row) => {
      if (err) {
        return res.status(500).json({ error: "Database error" });
      }
      res.json(row);
    }
  );
});

export default router;
