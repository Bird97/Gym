import { Router, Request, Response } from "express";
import { body, validationResult } from "express-validator";
import pool from "../database";
import { authenticateToken } from "../middlewares/auth.middleware";

const router = Router();

// Todas las rutas requieren autenticación
router.use(authenticateToken);

/**
 * @openapi
 * /api/inventory:
 *   get:
 *     summary: Obtener inventario con filtros
 *     tags:
 *       - Inventario
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *       - in: query
 *         name: low_stock
 *         schema:
 *           type: boolean
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de items de inventario
 */
// GET - Obtener todos los items de inventario
router.get("/", async (req: Request, res: Response) => {
  try {
    const { category, low_stock, search } = req.query;

    let query = "SELECT * FROM inventory WHERE TRUE";
    const params: any[] = [];
    let paramCount = 1;

    if (search) {
      query += ` AND name ILIKE $${paramCount}`;
      params.push(`%${search}%`);
      paramCount++;
    }

    if (category) {
      query += ` AND category = $${paramCount}`;
      params.push(category);
      paramCount++;
    }

    if (low_stock === "true") {
      query += ` AND quantity <= min_stock`;
    }

    query += " ORDER BY created_at DESC";

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener inventario" });
  }
});

/**
 * @openapi
 * /api/inventory/{id}:
 *   get:
 *     summary: Obtener item de inventario por ID
 *     tags:
 *       - Inventario
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Datos del item de inventario
 *       404:
 *         description: Item no encontrado
 */
// GET - Obtener un item por ID
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query("SELECT * FROM inventory WHERE id = $1", [
      id,
    ]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Item no encontrado" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener item" });
  }
});

/**
 * @openapi
 * /api/inventory:
 *   post:
 *     summary: Crear nuevo item de inventario
 *     tags:
 *       - Inventario
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - category
 *               - quantity
 *               - unit
 *             properties:
 *               name:
 *                 type: string
 *               category:
 *                 type: string
 *               quantity:
 *                 type: integer
 *               unit:
 *                 type: string
 *               min_stock:
 *                 type: integer
 *               price:
 *                 type: number
 *               supplier:
 *                 type: string
 *               last_purchase_date:
 *                 type: string
 *               notes:
 *                 type: string
 *     responses:
 *       201:
 *         description: Item creado exitosamente
 *       400:
 *         description: Validación fallida
 */
// POST - Crear nuevo item
router.post(
  "/",
  [
    body("name").notEmpty().withMessage("Nombre requerido"),
    body("category").notEmpty().withMessage("Categoría requerida"),
    body("quantity").isInt().withMessage("Cantidad debe ser un número entero"),
    body("unit").notEmpty().withMessage("Unidad requerida"),
  ],
  async (req: Request, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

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

      const result = await pool.query(
        `INSERT INTO inventory (
          name, category, quantity, unit, min_stock, price, supplier, last_purchase_date, notes
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING id`,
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
      );

      res.status(201).json({
        message: "Item creado exitosamente",
        id: result.rows[0].id,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Error al crear item" });
    }
  },
);

/**
 * @openapi
 * /api/inventory/{id}:
 *   put:
 *     summary: Actualizar item de inventario
 *     tags:
 *       - Inventario
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Item actualizado exitosamente
 *       404:
 *         description: Item no encontrado
 */
// PUT - Actualizar item
router.put("/:id", async (req: Request, res: Response) => {
  try {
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

    const result = await pool.query(
      `UPDATE inventory SET
        name = $1, category = $2, quantity = $3, unit = $4, min_stock = $5,
        price = $6, supplier = $7, last_purchase_date = $8, notes = $9,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $10`,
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
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Item no encontrado" });
    }

    res.json({ message: "Item actualizado exitosamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al actualizar item" });
  }
});

/**
 * @openapi
 * /api/inventory/{id}:
 *   delete:
 *     summary: Eliminar item de inventario
 *     tags:
 *       - Inventario
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Item eliminado exitosamente
 *       404:
 *         description: Item no encontrado
 */
// DELETE - Eliminar item
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query("DELETE FROM inventory WHERE id = $1", [
      id,
    ]);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Item no encontrado" });
    }

    res.json({ message: "Item eliminado exitosamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al eliminar item" });
  }
});

export default router;
