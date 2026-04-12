import { Router, Request, Response } from "express";
import { body, validationResult } from "express-validator";
import pool from "../database";
import { authenticateToken } from "../middlewares/auth.middleware";

const router = Router();

// Todas las rutas requieren autenticación
router.use(authenticateToken);

/**
 * @openapi
 * /api/clients:
 *   get:
 *     summary: Obtener todos los clientes
 *     tags:
 *       - Clientes
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Búsqueda por nombre, email o teléfono
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [active, inactive]
 *         description: Filtrar por estado
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de clientes
 */
router.get("/", async (req, res) => {
  const { search, status } = req.query;

  let query = "SELECT * FROM clients WHERE 1=1";
  const params: any[] = [];
  let paramIndex = 1;

  if (search) {
    const searchPattern = `%${search}%`;
    query += ` AND (name ILIKE $${paramIndex} OR email ILIKE $${paramIndex + 1} OR phone ILIKE $${paramIndex + 2})`;
    params.push(searchPattern, searchPattern, searchPattern);
    paramIndex += 3;
  }

  if (status) {
    query += ` AND status = $${paramIndex}`;
    params.push(status);
    paramIndex += 1;
  }

  query += " ORDER BY created_at DESC";

  try {
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Database error" });
  }
});

/**
 * @openapi
 * /api/clients/{id}:
 *   get:
 *     summary: Obtener un cliente por ID
 *     tags:
 *       - Clientes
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
 *         description: Datos del cliente
 *       404:
 *         description: Cliente no encontrado
 */
// GET - Obtener un cliente por ID
router.get("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query("SELECT * FROM clients WHERE id = $1", [
      id,
    ]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Cliente no encontrado" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Database error" });
  }
});

/**
 * @openapi
 * /api/clients:
 *   post:
 *     summary: Crear un nuevo cliente
 *     tags:
 *       - Clientes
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
 *               - email
 *               - phone
 *               - join_date
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               phone:
 *                 type: string
 *               date_of_birth:
 *                 type: string
 *                 format: date
 *               gender:
 *                 type: string
 *                 enum: [M, F, O]
 *               address:
 *                 type: string
 *               join_date:
 *                 type: string
 *                 format: date
 *               status:
 *                 type: string
 *                 enum: [active, inactive]
 *     responses:
 *       201:
 *         description: Cliente creado exitosamente
 *       400:
 *         description: Validación fallida
 */
// POST - Crear un nuevo cliente
router.post(
  "/",
  [
    body("name").notEmpty().withMessage("Nombre requerido"),
    body("email").isEmail().withMessage("Email inválido"),
    body("phone").notEmpty().withMessage("Teléfono requerido"),
    body("join_date").notEmpty().withMessage("Fecha de ingreso requerida"),
  ],
  async (req: Request, res: Response) => {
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

    try {
      const result = await pool.query(
        `INSERT INTO clients (
          name, email, phone, date_of_birth, gender, address,
          emergency_contact, emergency_phone, health_issues,
          has_health_issues, join_date, status, notes
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13) RETURNING id`,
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
          has_health_issues || false,
          join_date,
          status,
          notes,
        ],
      );

      res.status(201).json({
        message: "Cliente creado exitosamente",
        id: result.rows[0].id,
      });
    } catch (error: any) {
      if (error.message.includes("unique")) {
        return res.status(400).json({ error: "Email ya existe" });
      }
      res.status(500).json({ error: "Error al crear cliente" });
    }
  },
);

/**
 * @openapi
 * /api/clients/{id}:
 *   put:
 *     summary: Actualizar datos de un cliente
 *     tags:
 *       - Clientes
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
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               phone:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [active, inactive]
 *     responses:
 *       200:
 *         description: Cliente actualizado exitosamente
 *       404:
 *         description: Cliente no encontrado
 */
// PUT - Actualizar un cliente
router.put("/:id", async (req, res) => {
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

  try {
    const result = await pool.query(
      `UPDATE clients SET
        name = $1, email = $2, phone = $3, date_of_birth = $4, gender = $5,
        address = $6, emergency_contact = $7, emergency_phone = $8,
        health_issues = $9, has_health_issues = $10, status = $11, notes = $12,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $13`,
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
        has_health_issues || false,
        status,
        notes,
        id,
      ],
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Cliente no encontrado" });
    }
    res.json({ message: "Cliente actualizado exitosamente" });
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar cliente" });
  }
});

/**
 * @openapi
 * /api/clients/{id}:
 *   delete:
 *     summary: Eliminar un cliente
 *     tags:
 *       - Clientes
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
 *         description: Cliente eliminado exitosamente
 *       404:
 *         description: Cliente no encontrado
 */
router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query("DELETE FROM clients WHERE id = $1", [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Cliente no encontrado" });
    }
    res.json({ message: "Cliente eliminado exitosamente" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar cliente" });
  }
});

/**
 * @openapi
 * /api/clients/{id}/memberships:
 *   get:
 *     summary: Obtener membresías de un cliente
 *     tags:
 *       - Clientes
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
 *         description: Lista de membresías del cliente
 */
router.get("/:id/memberships", async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      `SELECT cm.*, mp.name as plan_name, mp.duration_days
       FROM client_memberships cm
       JOIN membership_plans mp ON cm.plan_id = mp.id
       WHERE cm.client_id = $1
       ORDER BY cm.created_at DESC`,
      [id],
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Database error" });
  }
});

export default router;
