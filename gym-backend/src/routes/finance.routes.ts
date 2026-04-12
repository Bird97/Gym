import { Router, Request, Response } from "express";
import { body, validationResult } from "express-validator";
import pool from "../database";
import { authenticateToken } from "../middlewares/auth.middleware";

const router = Router();

// Todas las rutas requieren autenticación
router.use(authenticateToken);

/**
 * @openapi
 * /api/finance/transactions:
 *   get:
 *     summary: Obtener transacciones con filtros
 *     tags:
 *       - Finanzas
 *     parameters:
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *       - in: query
 *         name: start_date
 *         schema:
 *           type: string
 *       - in: query
 *         name: end_date
 *         schema:
 *           type: string
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de transacciones
 */
// GET - Obtener transacciones con filtros
router.get("/transactions", async (req: Request, res: Response) => {
  try {
    const { type, category, start_date, end_date } = req.query;

    let query = "SELECT * FROM transactions WHERE TRUE";
    const params: any[] = [];
    let paramCount = 1;

    if (type) {
      query += ` AND type = $${paramCount}`;
      params.push(type);
      paramCount++;
    }

    if (category) {
      query += ` AND category = $${paramCount}`;
      params.push(category);
      paramCount++;
    }

    if (start_date) {
      query += ` AND transaction_date >= $${paramCount}`;
      params.push(start_date);
      paramCount++;
    }

    if (end_date) {
      query += ` AND transaction_date <= $${paramCount}`;
      params.push(end_date);
      paramCount++;
    }

    query += " ORDER BY transaction_date DESC";

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener transacciones" });
  }
});

/**
 * @openapi
 * /api/finance/transactions:
 *   post:
 *     summary: Crear nueva transacción
 *     tags:
 *       - Finanzas
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - type
 *               - category
 *               - amount
 *               - description
 *               - transaction_date
 *             properties:
 *               type:
 *                 type: string
 *               category:
 *                 type: string
 *               amount:
 *                 type: number
 *               description:
 *                 type: string
 *               payment_method:
 *                 type: string
 *               transaction_date:
 *                 type: string
 *               reference_id:
 *                 type: integer
 *               reference_type:
 *                 type: string
 *               notes:
 *                 type: string
 *     responses:
 *       201:
 *         description: Transacción creada exitosamente
 *       400:
 *         description: Validación fallida
 */
// POST - Crear nueva transacción
router.post(
  "/transactions",
  [
    body("type").notEmpty().withMessage("Tipo requerido"),
    body("category").notEmpty().withMessage("Categoría requerida"),
    body("amount")
      .isFloat({ min: 0 })
      .withMessage("Cantidad debe ser mayor a 0"),
    body("description").notEmpty().withMessage("Descripción requerida"),
    body("transaction_date").notEmpty().withMessage("Fecha requerida"),
  ],
  async (req: Request, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const {
        type,
        category,
        amount,
        description,
        payment_method,
        transaction_date,
        reference_id,
        reference_type,
        notes,
      } = req.body;

      const result = await pool.query(
        `INSERT INTO transactions (
          type, category, amount, description, payment_method,
          transaction_date, reference_id, reference_type, created_by, notes
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        RETURNING id`,
        [
          type,
          category,
          amount,
          description,
          payment_method,
          transaction_date,
          reference_id || null,
          reference_type || null,
          "admin",
          notes,
        ],
      );

      res.status(201).json({
        message: "Transacción creada exitosamente",
        id: result.rows[0].id,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Error al crear transacción" });
    }
  },
);

/**
 * @openapi
 * /api/finance/summary:
 *   get:
 *     summary: Obtener resumen financiero
 *     tags:
 *       - Finanzas
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Resumen financiero con ingresos, gastos y balance
 */
// GET - Obtener resumen financiero
router.get("/summary", async (req: Request, res: Response) => {
  try {
    const incomesResult = await pool.query(
      `SELECT COALESCE(SUM(amount), 0) as total FROM transactions WHERE type = 'income'`,
    );
    const expensesResult = await pool.query(
      `SELECT COALESCE(SUM(amount), 0) as total FROM transactions WHERE type = 'expense'`,
    );
    const transactionsResult = await pool.query(
      `SELECT COUNT(*) as count FROM transactions`,
    );

    const incomes = parseFloat(incomesResult.rows[0].total);
    const expenses = parseFloat(expensesResult.rows[0].total);
    const balance = incomes - expenses;
    const transactionCount = parseInt(transactionsResult.rows[0].count);

    res.json({
      total_incomes: incomes,
      total_expenses: expenses,
      balance: balance,
      total_transactions: transactionCount,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener resumen financiero" });
  }
});

/**
 * @openapi
 * /api/finance/reports/{type}:
 *   get:
 *     summary: Obtener reportes por tipo
 *     tags:
 *       - Finanzas
 *     parameters:
 *       - in: path
 *         name: type
 *         required: true
 *         schema:
 *           type: string
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Reporte financiero por tipo
 */
// GET - Obtener reportes por tipo
router.get("/reports/:type", async (req: Request, res: Response) => {
  try {
    const { type } = req.params;

    const result = await pool.query(
      `SELECT
        category,
        COUNT(*) as transaction_count,
        SUM(amount) as total_amount
      FROM transactions
      WHERE type = $1
      GROUP BY category
      ORDER BY total_amount DESC`,
      [type],
    );

    res.json({
      report_type: type,
      data: result.rows,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener reporte" });
  }
});

export default router;
