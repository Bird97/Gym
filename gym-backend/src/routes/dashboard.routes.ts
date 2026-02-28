import { Router } from "express";
import db from "../database";
import { authenticateToken } from "../middlewares/auth.middleware";

const router = Router();
router.use(authenticateToken);

// GET - Estadísticas generales del dashboard
router.get("/stats", (req, res) => {
  const today = new Date().toISOString().split("T")[0];
  const firstDayOfMonth = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    1
  )
    .toISOString()
    .split("T")[0];

  // Ejecutar múltiples queries para obtener estadísticas
  Promise.all([
    // Total de clientes activos
    new Promise((resolve, reject) => {
      db.get(
        "SELECT COUNT(*) as count FROM clients WHERE status = 'active'",
        [],
        (err, row: any) => (err ? reject(err) : resolve(row.count))
      );
    }),

    // Clientes activos hoy
    new Promise((resolve, reject) => {
      db.get(
        "SELECT COUNT(DISTINCT client_id) as count FROM access_logs WHERE DATE(entry_time) = ?",
        [today],
        (err, row: any) => (err ? reject(err) : resolve(row.count))
      );
    }),

    // Total entrenadores activos
    new Promise((resolve, reject) => {
      db.get(
        "SELECT COUNT(*) as count FROM trainers WHERE status = 'active'",
        [],
        (err, row: any) => (err ? reject(err) : resolve(row.count))
      );
    }),

    // Ingresos del mes
    new Promise((resolve, reject) => {
      db.get(
        "SELECT SUM(amount) as total FROM transactions WHERE type = 'income' AND transaction_date >= ?",
        [firstDayOfMonth],
        (err, row: any) => (err ? reject(err) : resolve(row.total || 0))
      );
    }),

    // Gastos del mes
    new Promise((resolve, reject) => {
      db.get(
        "SELECT SUM(amount) as total FROM transactions WHERE type = 'expense' AND transaction_date >= ?",
        [firstDayOfMonth],
        (err, row: any) => (err ? reject(err) : resolve(row.total || 0))
      );
    }),

    // Membresías por vencer (próximos 7 días)
    new Promise((resolve, reject) => {
      const nextWeek = new Date();
      nextWeek.setDate(nextWeek.getDate() + 7);
      db.get(
        "SELECT COUNT(*) as count FROM client_memberships WHERE status = 'active' AND end_date BETWEEN ? AND ?",
        [today, nextWeek.toISOString().split("T")[0]],
        (err, row: any) => (err ? reject(err) : resolve(row.count))
      );
    }),

    // Items de inventario con stock bajo
    new Promise((resolve, reject) => {
      db.get(
        "SELECT COUNT(*) as count FROM inventory WHERE quantity <= min_stock",
        [],
        (err, row: any) => (err ? reject(err) : resolve(row.count))
      );
    }),

    // Máquinas que requieren mantenimiento
    new Promise((resolve, reject) => {
      db.get(
        "SELECT COUNT(*) as count FROM machines WHERE next_maintenance_date <= ?",
        [today],
        (err, row: any) => (err ? reject(err) : resolve(row.count))
      );
    }),
  ])
    .then(
      ([
        totalClients,
        activeToday,
        totalTrainers,
        monthIncome,
        monthExpenses,
        expiringMemberships,
        lowStockItems,
        maintenanceNeeded,
      ]) => {
        res.json({
          totalClients,
          activeToday,
          totalTrainers,
          monthIncome,
          monthExpenses,
          netIncome: (monthIncome as number) - (monthExpenses as number),
          expiringMemberships,
          lowStockItems,
          maintenanceNeeded,
        });
      }
    )
    .catch((err) => {
      console.error("Error fetching dashboard stats:", err);
      res.status(500).json({ error: "Error al obtener estadísticas" });
    });
});

// GET - Ingresos por mes (últimos 12 meses)
router.get("/revenue-chart", (req, res) => {
  db.all(
    `SELECT 
      strftime('%Y-%m', transaction_date) as month,
      SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) as income,
      SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) as expenses
    FROM transactions
    WHERE transaction_date >= date('now', '-12 months')
    GROUP BY month
    ORDER BY month ASC`,
    [],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: "Database error" });
      }
      res.json(rows);
    }
  );
});

// GET - Actividad reciente
router.get("/recent-activity", (req, res) => {
  const limit = req.query.limit || 10;

  db.all(
    `SELECT 
      'access' as type,
      c.name as client_name,
      datetime(al.entry_time) as timestamp,
      'Entrada al gimnasio' as description
    FROM access_logs al
    JOIN clients c ON al.client_id = c.id
    WHERE DATE(al.entry_time) = DATE('now')
    
    UNION ALL
    
    SELECT 
      'membership' as type,
      c.name as client_name,
      datetime(cm.created_at) as timestamp,
      'Nueva membresía: ' || mp.name as description
    FROM client_memberships cm
    JOIN clients c ON cm.client_id = c.id
    JOIN membership_plans mp ON cm.plan_id = mp.id
    WHERE DATE(cm.created_at) = DATE('now')
    
    ORDER BY timestamp DESC
    LIMIT ?`,
    [limit],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: "Database error" });
      }
      res.json(rows);
    }
  );
});

// GET - Top clientes por asistencia
router.get("/top-clients", (req, res) => {
  const limit = req.query.limit || 5;
  const days = req.query.days || 30;

  db.all(
    `SELECT 
      c.id,
      c.name,
      c.email,
      COUNT(*) as visits,
      AVG(al.duration_minutes) as avg_duration
    FROM access_logs al
    JOIN clients c ON al.client_id = c.id
    WHERE al.entry_time >= datetime('now', '-${days} days')
    GROUP BY c.id
    ORDER BY visits DESC
    LIMIT ?`,
    [limit],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: "Database error" });
      }
      res.json(rows);
    }
  );
});

export default router;
