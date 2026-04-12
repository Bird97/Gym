import { Router, Request, Response } from "express";
import { body, validationResult } from "express-validator";
import pool from "../database";
import { authenticateToken } from "../middlewares/auth.middleware";

const router = Router();

// Todas las rutas requieren autenticación
router.use(authenticateToken);

/**
 * @openapi
 * /api/access:
 *   get:
 *     summary: Obtener registros de acceso con filtros
 *     tags:
 *       - Control de Acceso
 *     parameters:
 *       - in: query
 *         name: client_id
 *         schema:
 *           type: integer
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
 *         description: Lista de registros de acceso
 */
// GET - Obtener registros de acceso
router.get("/", async (req: Request, res: Response) => {
  try {
    const { client_id, start_date, end_date } = req.query;

    let query = "SELECT * FROM access_logs WHERE TRUE";
    const params: any[] = [];
    let paramCount = 1;

    if (client_id) {
      query += ` AND client_id = $${paramCount}`;
      params.push(client_id);
      paramCount++;
    }

    if (start_date) {
      query += ` AND entry_time >= $${paramCount}`;
      params.push(start_date);
      paramCount++;
    }

    if (end_date) {
      query += ` AND entry_time <= $${paramCount}`;
      params.push(end_date);
      paramCount++;
    }

    query += " ORDER BY entry_time DESC";

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener registros de acceso" });
  }
});

/**
 * @openapi
 * /api/access:
 *   post:
 *     summary: Registrar entrada de cliente
 *     tags:
 *       - Control de Acceso
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - client_id
 *             properties:
 *               client_id:
 *                 type: integer
 *               notes:
 *                 type: string
 *     responses:
 *       201:
 *         description: Entrada registrada exitosamente
 *       400:
 *         description: Validación fallida
 */
// POST - Registrar entrada de cliente
router.post(
  "/",
  [body("client_id").isInt().withMessage("ID de cliente requerido")],
  async (req: Request, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { client_id, notes } = req.body;

      // Verificar que el cliente existe y tiene membresía activa
      const clientResult = await pool.query(
        `SELECT c.id FROM clients c
         WHERE c.id = $1 AND c.status = 'active'`,
        [client_id],
      );

      if (clientResult.rows.length === 0) {
        return res
          .status(404)
          .json({ error: "Cliente no encontrado o inactivo" });
      }

      const result = await pool.query(
        `INSERT INTO access_logs (client_id, entry_time, notes)
         VALUES ($1, CURRENT_TIMESTAMP, $2)
         RETURNING id`,
        [client_id, notes || null],
      );

      res.status(201).json({
        message: "Entrada registrada exitosamente",
        id: result.rows[0].id,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Error al registrar entrada" });
    }
  },
);

/**
 * @openapi
 * /api/access/{id}:
 *   put:
 *     summary: Actualizar registro de acceso (registrar salida)
 *     tags:
 *       - Control de Acceso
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
 *         description: Salida registrada exitosamente
 *       404:
 *         description: Registro no encontrado
 */
// PUT - Registrar salida (actualizar registro)
router.put("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { notes } = req.body;

    // Obtener el registro para calcular duración
    const accessLogResult = await pool.query(
      `SELECT entry_time FROM access_logs WHERE id = $1`,
      [id],
    );

    if (accessLogResult.rows.length === 0) {
      return res
        .status(404)
        .json({ error: "Registro de acceso no encontrado" });
    }

    const entryTime = accessLogResult.rows[0].entry_time;
    const exitTime = new Date();
    const durationMinutes = Math.floor(
      (exitTime.getTime() - entryTime.getTime()) / 60000,
    );

    const result = await pool.query(
      `UPDATE access_logs SET
        exit_time = CURRENT_TIMESTAMP,
        duration_minutes = $1,
        notes = COALESCE($2, notes)
      WHERE id = $3`,
      [durationMinutes, notes || null, id],
    );

    if (result.rowCount === 0) {
      return res
        .status(404)
        .json({ error: "Registro de acceso no encontrado" });
    }

    res.json({
      message: "Salida registrada exitosamente",
      duration_minutes: durationMinutes,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al registrar salida" });
  }
});

/**
 * @openapi
 * /api/access/{id}:
 *   delete:
 *     summary: Eliminar registro de acceso
 *     tags:
 *       - Control de Acceso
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
 *         description: Registro eliminado exitosamente
 *       404:
 *         description: Registro no encontrado
 */
// DELETE - Eliminar registro
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query("DELETE FROM access_logs WHERE id = $1", [
      id,
    ]);

    if (result.rowCount === 0) {
      return res
        .status(404)
        .json({ error: "Registro de acceso no encontrado" });
    }

    res.json({ message: "Registro eliminado exitosamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al eliminar registro" });
  }
});

export default router;
