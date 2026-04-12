import { Router, Request, Response } from "express";
import pool from "../database";
import { authenticateToken } from "../middlewares/auth.middleware";

const router = Router();

// Todas las rutas requieren autenticación
router.use(authenticateToken);

/**
 * @openapi
 * /api/dashboard:
 *   get:
 *     summary: Obtener estadísticas generales del sistema
 *     tags:
 *       - Dashboard
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Estadísticas generales
 */
// GET - Estadísticas generales
router.get("/", async (req: Request, res: Response) => {
  try {
    const activeClientsResult = await pool.query(
      `SELECT COUNT(*) as count FROM clients WHERE status = 'active'`,
    );

    const monthlyRevenueResult = await pool.query(
      `SELECT COALESCE(SUM(amount), 0) as total FROM transactions
       WHERE type = 'income' AND transaction_date >= CURRENT_DATE - INTERVAL '30 days'`,
    );

    const totalMembershipsResult = await pool.query(
      `SELECT COUNT(*) as count FROM client_memberships WHERE status = 'active'`,
    );

    const trainersResult = await pool.query(
      `SELECT COUNT(*) as count FROM trainers WHERE status = 'active'`,
    );

    const machinesResult = await pool.query(
      `SELECT COUNT(*) as count FROM machines WHERE status = 'operational'`,
    );

    res.json({
      active_clients: parseInt(activeClientsResult.rows[0].count),
      monthly_revenue: parseFloat(monthlyRevenueResult.rows[0].total),
      active_memberships: parseInt(totalMembershipsResult.rows[0].count),
      active_trainers: parseInt(trainersResult.rows[0].count),
      operational_machines: parseInt(machinesResult.rows[0].count),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener estadísticas" });
  }
});

/**
 * @openapi
 * /api/dashboard/stats:
 *   get:
 *     summary: Obtener métricas del sistema
 *     tags:
 *       - Dashboard
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Métricas del sistema
 */
// GET - Métricas del sistema
router.get("/stats", async (req: Request, res: Response) => {
  try {
    const totalClientsResult = await pool.query(
      `SELECT COUNT(*) as count FROM clients`,
    );

    const totalRevenueResult = await pool.query(
      `SELECT COALESCE(SUM(amount), 0) as total FROM transactions WHERE type = 'income'`,
    );

    const totalExpensesResult = await pool.query(
      `SELECT COALESCE(SUM(amount), 0) as total FROM transactions WHERE type = 'expense'`,
    );

    const accessLogsResult = await pool.query(
      `SELECT COUNT(*) as count FROM access_logs WHERE entry_time >= CURRENT_DATE`,
    );

    const totalInventoryResult = await pool.query(
      `SELECT COUNT(*) as count FROM inventory`,
    );

    const lowStockItemsResult = await pool.query(
      `SELECT COUNT(*) as count FROM inventory WHERE quantity <= min_stock`,
    );

    const totalRevenue = parseFloat(totalRevenueResult.rows[0].total);
    const totalExpenses = parseFloat(totalExpensesResult.rows[0].total);

    res.json({
      total_clients: parseInt(totalClientsResult.rows[0].count),
      total_revenue: totalRevenue,
      total_expenses: totalExpenses,
      balance: totalRevenue - totalExpenses,
      today_access_logs: parseInt(accessLogsResult.rows[0].count),
      total_inventory_items: parseInt(totalInventoryResult.rows[0].count),
      low_stock_items: parseInt(lowStockItemsResult.rows[0].count),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener métricas" });
  }
});

/**
 * @openapi
 * /api/dashboard/charts:
 *   get:
 *     summary: Obtener datos para gráficos
 *     tags:
 *       - Dashboard
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Datos para gráficos
 */
// GET - Datos para gráficos
router.get("/charts", async (req: Request, res: Response) => {
  try {
    const monthlyRevenueResult = await pool.query(
      `SELECT DATE_TRUNC('month', transaction_date) as month,
              SUM(amount) as total
       FROM transactions
       WHERE type = 'income' AND transaction_date >= CURRENT_DATE - INTERVAL '12 months'
       GROUP BY DATE_TRUNC('month', transaction_date)
       ORDER BY month DESC`,
    );

    const membershipStatusResult = await pool.query(
      `SELECT status, COUNT(*) as count
       FROM client_memberships
       GROUP BY status`,
    );

    const categoryRevenueResult = await pool.query(
      `SELECT category, SUM(amount) as total
       FROM transactions
       WHERE type = 'income'
       GROUP BY category
       ORDER BY total DESC`,
    );

    const clientGrowthResult = await pool.query(
      `SELECT DATE_TRUNC('month', join_date) as month, COUNT(*) as count
       FROM clients
       WHERE join_date >= CURRENT_DATE - INTERVAL '12 months'
       GROUP BY DATE_TRUNC('month', join_date)
       ORDER BY month DESC`,
    );

    res.json({
      monthly_revenue: monthlyRevenueResult.rows,
      membership_status: membershipStatusResult.rows,
      category_revenue: categoryRevenueResult.rows,
      client_growth: clientGrowthResult.rows,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener datos de gráficos" });
  }
});

export default router;
