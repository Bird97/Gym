import { Router, Request, Response } from "express";
import { body, validationResult } from "express-validator";
import pool from "../database";
import { authenticateToken } from "../middlewares/auth.middleware";

const router = Router();

// Todas las rutas requieren autenticación
router.use(authenticateToken);

/**
 * @openapi
 * /api/machines:
 *   get:
 *     summary: Obtener máquinas con filtros
 *     tags:
 *       - Máquinas
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de máquinas
 */
// GET - Obtener todas las máquinas
router.get("/", async (req: Request, res: Response) => {
  try {
    const { category, status, search } = req.query;

    let query = "SELECT * FROM machines WHERE TRUE";
    const params: any[] = [];
    let paramCount = 1;

    if (search) {
      query += ` AND (name ILIKE $${paramCount} OR serial_number ILIKE $${paramCount + 1})`;
      const searchPattern = `%${search}%`;
      params.push(searchPattern, searchPattern);
      paramCount += 2;
    }

    if (category) {
      query += ` AND category = $${paramCount}`;
      params.push(category);
      paramCount++;
    }

    if (status) {
      query += ` AND status = $${paramCount}`;
      params.push(status);
      paramCount++;
    }

    query += " ORDER BY created_at DESC";

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener máquinas" });
  }
});

/**
 * @openapi
 * /api/machines/{id}:
 *   get:
 *     summary: Obtener máquina por ID
 *     tags:
 *       - Máquinas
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
 *         description: Datos de la máquina
 *       404:
 *         description: Máquina no encontrada
 */
// GET - Obtener máquina por ID
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query("SELECT * FROM machines WHERE id = $1", [
      id,
    ]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Máquina no encontrada" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener máquina" });
  }
});

/**
 * @openapi
 * /api/machines:
 *   post:
 *     summary: Crear nueva máquina
 *     tags:
 *       - Máquinas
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
 *             properties:
 *               name:
 *                 type: string
 *               category:
 *                 type: string
 *               brand:
 *                 type: string
 *               model:
 *                 type: string
 *               purchase_date:
 *                 type: string
 *               purchase_price:
 *                 type: number
 *               status:
 *                 type: string
 *               location:
 *                 type: string
 *               serial_number:
 *                 type: string
 *     responses:
 *       201:
 *         description: Máquina creada exitosamente
 *       400:
 *         description: Validación fallida
 */
// POST - Crear nueva máquina
router.post(
  "/",
  [
    body("name").notEmpty().withMessage("Nombre requerido"),
    body("category").notEmpty().withMessage("Categoría requerida"),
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
        brand,
        model,
        purchase_date,
        purchase_price,
        status = "operational",
        location,
        serial_number,
      } = req.body;

      const result = await pool.query(
        `INSERT INTO machines (
          name, category, brand, model, purchase_date, purchase_price,
          status, location, serial_number
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING id`,
        [
          name,
          category,
          brand,
          model,
          purchase_date,
          purchase_price,
          status,
          location,
          serial_number,
        ],
      );

      res.status(201).json({
        message: "Máquina creada exitosamente",
        id: result.rows[0].id,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Error al crear máquina" });
    }
  },
);

/**
 * @openapi
 * /api/machines/{id}:
 *   put:
 *     summary: Actualizar máquina
 *     tags:
 *       - Máquinas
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
 *         description: Máquina actualizada exitosamente
 *       404:
 *         description: Máquina no encontrada
 */
// PUT - Actualizar máquina
router.put("/:id", async (req: Request, res: Response) => {
  try {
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

    const result = await pool.query(
      `UPDATE machines SET
        name = $1, category = $2, brand = $3, model = $4, purchase_date = $5,
        purchase_price = $6, status = $7, last_maintenance_date = $8,
        next_maintenance_date = $9, maintenance_notes = $10, location = $11,
        serial_number = $12, updated_at = CURRENT_TIMESTAMP
      WHERE id = $13`,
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
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Máquina no encontrada" });
    }

    res.json({ message: "Máquina actualizada exitosamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al actualizar máquina" });
  }
});

/**
 * @openapi
 * /api/machines/{id}:
 *   delete:
 *     summary: Eliminar máquina
 *     tags:
 *       - Máquinas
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
 *         description: Máquina eliminada exitosamente
 *       404:
 *         description: Máquina no encontrada
 */
// DELETE - Eliminar máquina
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query("DELETE FROM machines WHERE id = $1", [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Máquina no encontrada" });
    }

    res.json({ message: "Máquina eliminada exitosamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al eliminar máquina" });
  }
});

/**
 * @openapi
 * /api/machines/{id}/maintenance:
 *   get:
 *     summary: Obtener historial de mantenimiento
 *     tags:
 *       - Máquinas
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
 *         description: Historial de mantenimiento
 */
// GET - Obtener historial de mantenimiento
router.get("/:id/maintenance", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT * FROM machine_maintenance WHERE machine_id = $1
       ORDER BY maintenance_date DESC`,
      [id],
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ error: "Error al obtener historial de mantenimiento" });
  }
});

/**
 * @openapi
 * /api/machines/{id}/maintenance:
 *   post:
 *     summary: Agregar registro de mantenimiento
 *     tags:
 *       - Máquinas
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - maintenance_date
 *               - maintenance_type
 *             properties:
 *               maintenance_date:
 *                 type: string
 *               maintenance_type:
 *                 type: string
 *               description:
 *                 type: string
 *               cost:
 *                 type: number
 *               performed_by:
 *                 type: string
 *               next_maintenance_date:
 *                 type: string
 *     responses:
 *       201:
 *         description: Mantenimiento agregado exitosamente
 */
// POST - Agregar mantenimiento
router.post(
  "/:id/maintenance",
  [
    body("maintenance_date").notEmpty().withMessage("Fecha requerida"),
    body("maintenance_type")
      .notEmpty()
      .withMessage("Tipo de mantenimiento requerido"),
  ],
  async (req: Request, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { id } = req.params;
      const {
        maintenance_date,
        maintenance_type,
        description,
        cost = 0,
        performed_by,
        next_maintenance_date,
      } = req.body;

      const result = await pool.query(
        `INSERT INTO machine_maintenance (
          machine_id, maintenance_date, maintenance_type, description,
          cost, performed_by, next_maintenance_date
        ) VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING id`,
        [
          id,
          maintenance_date,
          maintenance_type,
          description,
          cost,
          performed_by,
          next_maintenance_date,
        ],
      );

      res.status(201).json({
        message: "Mantenimiento agregado exitosamente",
        id: result.rows[0].id,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Error al agregar mantenimiento" });
    }
  },
);

export default router;
