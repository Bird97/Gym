import { Router, Request, Response } from "express";
import { body, validationResult } from "express-validator";
import pool from "../database";
import { authenticateToken } from "../middlewares/auth.middleware";

const router = Router();

// Todas las rutas requieren autenticación
router.use(authenticateToken);

/**
 * @openapi
 * /api/trainers:
 *   get:
 *     summary: Obtener todos los entrenadores
 *     tags:
 *       - Entrenadores
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [active, inactive]
 *       - in: query
 *         name: specialty
 *         schema:
 *           type: string
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de entrenadores
 */
// GET - Obtener todos los entrenadores
router.get("/", async (req, res) => {
  try {
    const { search, status, specialty } = req.query;

    let query = "SELECT * FROM trainers WHERE TRUE";
    const params: any[] = [];
    let paramCount = 1;

    if (search) {
      query += ` AND (name ILIKE $${paramCount} OR email ILIKE $${paramCount + 1} OR specialty ILIKE $${paramCount + 2})`;
      const searchPattern = `%${search}%`;
      params.push(searchPattern, searchPattern, searchPattern);
      paramCount += 3;
    }

    if (status) {
      query += ` AND status = $${paramCount}`;
      params.push(status);
      paramCount++;
    }

    if (specialty) {
      query += ` AND specialty = $${paramCount}`;
      params.push(specialty);
      paramCount++;
    }

    query += " ORDER BY created_at DESC";

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

/**
 * @openapi
 * /api/trainers/{id}:
 *   get:
 *     summary: Obtener un entrenador por ID
 *     tags:
 *       - Entrenadores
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
 *         description: Datos del entrenador
 *       404:
 *         description: Entrenador no encontrado
 */
// GET - Obtener un entrenador por ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query("SELECT * FROM trainers WHERE id = $1", [
      id,
    ]);
    const row = result.rows[0];

    if (!row) {
      return res.status(404).json({ error: "Entrenador no encontrado" });
    }
    res.json(row);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

/**
 * @openapi
 * /api/trainers:
 *   post:
 *     summary: Crear un nuevo entrenador
 *     tags:
 *       - Entrenadores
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
 *               - specialty
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               phone:
 *                 type: string
 *               specialty:
 *                 type: string
 *               certifications:
 *                 type: array
 *                 items:
 *                   type: string
 *               session_rate:
 *                 type: number
 *               monthly_rate:
 *                 type: number
 *               status:
 *                 type: string
 *                 enum: [active, inactive]
 *     responses:
 *       201:
 *         description: Entrenador creado exitosamente
 *       400:
 *         description: Validación fallida
 */
// POST - Crear un nuevo entrenador
router.post(
  "/",
  [
    body("name").notEmpty().withMessage("Nombre requerido"),
    body("email").isEmail().withMessage("Email inválido"),
    body("phone").notEmpty().withMessage("Teléfono requerido"),
    body("specialty").notEmpty().withMessage("Especialidad requerida"),
  ],
  async (req: Request, res: Response) => {
    try {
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

      const result = await pool.query(
        `INSERT INTO trainers (
          name, email, phone, specialty, certifications,
          session_rate, monthly_rate, active_clients, rating, status, image
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
        RETURNING id`,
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
      );

      res.status(201).json({
        message: "Entrenador creado exitosamente",
        id: result.rows[0].id,
      });
    } catch (err: any) {
      console.error(err);
      if (err.message.includes("unique")) {
        return res.status(400).json({ error: "Email ya existe" });
      }
      res.status(500).json({ error: "Error al crear entrenador" });
    }
  },
);

/**
 * @openapi
 * /api/trainers/{id}:
 *   put:
 *     summary: Actualizar un entrenador
 *     tags:
 *       - Entrenadores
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
 *         description: Entrenador actualizado exitosamente
 *       404:
 *         description: Entrenador no encontrado
 */
// PUT - Actualizar un entrenador
router.put("/:id", async (req: Request, res: Response) => {
  try {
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

    const result = await pool.query(
      `UPDATE trainers SET
        name = $1, email = $2, phone = $3, specialty = $4, certifications = $5,
        session_rate = $6, monthly_rate = $7, active_clients = $8, rating = $9,
        status = $10, image = $11, updated_at = CURRENT_TIMESTAMP
      WHERE id = $12`,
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
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Entrenador no encontrado" });
    }
    res.json({ message: "Entrenador actualizado exitosamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al actualizar entrenador" });
  }
});

/**
 * @openapi
 * /api/trainers/{id}:
 *   delete:
 *     summary: Eliminar un entrenador
 *     tags:
 *       - Entrenadores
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
 *         description: Entrenador eliminado exitosamente
 *       404:
 *         description: Entrenador no encontrado
 */
// DELETE - Eliminar un entrenador
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query("DELETE FROM trainers WHERE id = $1", [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Entrenador no encontrado" });
    }
    res.json({ message: "Entrenador eliminado exitosamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al eliminar entrenador" });
  }
});

/**
 * @openapi
 * /api/trainers/{id}/schedules:
 *   get:
 *     summary: Obtener horarios de un entrenador
 *     tags:
 *       - Entrenadores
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
 *         description: Lista de horarios
 */
// GET - Obtener horarios de un entrenador
router.get("/:id/schedules", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM trainer_schedules WHERE trainer_id = $1 ORDER BY day_of_week, start_time",
      [id],
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

/**
 * @openapi
 * /api/trainers/{id}/schedules:
 *   post:
 *     summary: Agregar horario a un entrenador
 *     tags:
 *       - Entrenadores
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Horario agregado exitosamente
 */
// POST - Agregar horario a un entrenador
router.post("/:id/schedules", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { day_of_week, start_time, end_time, is_available = true } = req.body;

    const result = await pool.query(
      `INSERT INTO trainer_schedules (trainer_id, day_of_week, start_time, end_time, is_available)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      [id, day_of_week, start_time, end_time, is_available || false],
    );

    res.status(201).json({
      message: "Horario agregado exitosamente",
      id: result.rows[0].id,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al agregar horario" });
  }
});

/**
 * @openapi
 * /api/trainers/schedules/{scheduleId}:
 *   put:
 *     summary: Actualizar un horario
 *     tags:
 *       - Entrenadores
 *     parameters:
 *       - in: path
 *         name: scheduleId
 *         required: true
 *         schema:
 *           type: integer
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Horario actualizado exitosamente
 */
// PUT - Actualizar un horario
router.put("/schedules/:scheduleId", async (req: Request, res: Response) => {
  try {
    const { scheduleId } = req.params;
    const { day_of_week, start_time, end_time, is_available } = req.body;

    const result = await pool.query(
      `UPDATE trainer_schedules SET
        day_of_week = $1, start_time = $2, end_time = $3, is_available = $4
      WHERE id = $5`,
      [day_of_week, start_time, end_time, is_available || false, scheduleId],
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Horario no encontrado" });
    }
    res.json({ message: "Horario actualizado exitosamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al actualizar horario" });
  }
});

/**
 * @openapi
 * /api/trainers/schedules/{scheduleId}:
 *   delete:
 *     summary: Eliminar un horario
 *     tags:
 *       - Entrenadores
 *     parameters:
 *       - in: path
 *         name: scheduleId
 *         required: true
 *         schema:
 *           type: integer
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Horario eliminado exitosamente
 */
// DELETE - Eliminar un horario
router.delete("/schedules/:scheduleId", async (req: Request, res: Response) => {
  try {
    const { scheduleId } = req.params;

    const result = await pool.query(
      "DELETE FROM trainer_schedules WHERE id = $1",
      [scheduleId],
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Horario no encontrado" });
    }
    res.json({ message: "Horario eliminado exitosamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al eliminar horario" });
  }
});

export default router;
