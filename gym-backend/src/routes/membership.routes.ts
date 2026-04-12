import { Router, Request, Response } from "express";
import { body, validationResult } from "express-validator";
import pool from "../database";
import { authenticateToken } from "../middlewares/auth.middleware";

const router = Router();
router.use(authenticateToken);

// ============ MEMBERSHIP PLANS ENDPOINTS ============

// GET - Obtener todos los planes de membresía
router.get("/plans", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      "SELECT * FROM membership_plans WHERE is_active = true ORDER BY price ASC",
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

// GET - Obtener plan por ID
router.get("/plans/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "SELECT * FROM membership_plans WHERE id = $1",
      [id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Plan no encontrado" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener plan" });
  }
});

// POST - Crear un plan de membresía
router.post(
  "/plans",
  [
    body("name").notEmpty().withMessage("Nombre requerido"),
    body("duration_days")
      .isInt({ min: 1 })
      .withMessage("Duración debe ser mayor a 0"),
    body("price").isFloat({ min: 0 }).withMessage("Precio debe ser válido"),
  ],
  async (req: Request, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const {
        name,
        duration_days,
        price,
        description,
        features,
        is_active = true,
      } = req.body;

      const result = await pool.query(
        `INSERT INTO membership_plans (name, duration_days, price, description, features, is_active)
         VALUES ($1, $2, $3, $4, $5, $6)
         RETURNING *`,
        [
          name,
          duration_days,
          price,
          description || null,
          features || null,
          is_active,
        ],
      );

      res.status(201).json(result.rows[0]);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Error al crear plan" });
    }
  },
);

// PUT - Actualizar plan de membresía
router.put("/plans/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, duration_days, price, description, features, is_active } =
      req.body;

    const result = await pool.query(
      `UPDATE membership_plans SET
        name = COALESCE($1, name),
        duration_days = COALESCE($2, duration_days),
        price = COALESCE($3, price),
        description = COALESCE($4, description),
        features = COALESCE($5, features),
        is_active = COALESCE($6, is_active),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $7
      RETURNING *`,
      [name, duration_days, price, description, features, is_active, id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Plan no encontrado" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al actualizar plan" });
  }
});

// DELETE - Eliminar plan de membresía (soft delete)
router.delete("/plans/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "UPDATE membership_plans SET is_active = false WHERE id = $1 RETURNING *",
      [id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Plan no encontrado" });
    }

    res.json({ message: "Plan eliminado exitosamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al eliminar plan" });
  }
});

// ============ CLIENT MEMBERSHIPS ENDPOINTS ============

// GET - Obtener membresías con filtros opcionales
router.get("/", async (req: Request, res: Response) => {
  try {
    const { status, client_id } = req.query;

    let query = `
      SELECT cm.*, c.name as client_name, mp.name as plan_name
      FROM client_memberships cm
      JOIN clients c ON cm.client_id = c.id
      JOIN membership_plans mp ON cm.plan_id = mp.id
      WHERE TRUE
    `;
    const params: any[] = [];
    let paramIndex = 1;

    if (status) {
      query += ` AND cm.status = $${paramIndex}`;
      params.push(status);
      paramIndex++;
    }

    if (client_id) {
      query += ` AND cm.client_id = $${paramIndex}`;
      params.push(client_id);
      paramIndex++;
    }

    query += " ORDER BY cm.created_at DESC";

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener membresías" });
  }
});

// GET - Obtener membresía por ID
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT cm.*, c.name as client_name, mp.name as plan_name
       FROM client_memberships cm
       JOIN clients c ON cm.client_id = c.id
       JOIN membership_plans mp ON cm.plan_id = mp.id
       WHERE cm.id = $1`,
      [id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Membresía no encontrada" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener membresía" });
  }
});

// POST - Crear membresía para un cliente
router.post(
  "/",
  [
    body("client_id").isInt().withMessage("ID de cliente requerido"),
    body("plan_id").isInt().withMessage("ID de plan requerido"),
    body("start_date").notEmpty().withMessage("Fecha de inicio requerida"),
    body("end_date").notEmpty().withMessage("Fecha de fin requerida"),
    body("amount_paid")
      .isFloat({ min: 0 })
      .withMessage("Monto válido requerido"),
  ],
  async (req: Request, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const {
        client_id,
        plan_id,
        start_date,
        end_date,
        status = "active",
        payment_status = "paid",
        amount_paid,
        payment_method,
        notes,
      } = req.body;

      const result = await pool.query(
        `INSERT INTO client_memberships (
          client_id, plan_id, start_date, end_date, status,
          payment_status, amount_paid, payment_method, notes
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING *`,
        [
          client_id,
          plan_id,
          start_date,
          end_date,
          status,
          payment_status,
          amount_paid,
          payment_method || null,
          notes || null,
        ],
      );

      res.status(201).json(result.rows[0]);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Error al asignar membresía" });
    }
  },
);

// PUT - Actualizar membresía
router.put("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status, payment_status, end_date, amount_paid, notes } = req.body;

    const result = await pool.query(
      `UPDATE client_memberships SET
        status = COALESCE($1, status),
        payment_status = COALESCE($2, payment_status),
        end_date = COALESCE($3, end_date),
        amount_paid = COALESCE($4, amount_paid),
        notes = COALESCE($5, notes),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $6
      RETURNING *`,
      [status, payment_status, end_date, amount_paid, notes, id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Membresía no encontrada" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al actualizar membresía" });
  }
});

// DELETE - Cancelar membresía
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `UPDATE client_memberships SET
        status = 'cancelled',
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $1
      RETURNING *`,
      [id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Membresía no encontrada" });
    }

    res.json({ message: "Membresía cancelada exitosamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al cancelar membresía" });
  }
});

export default router;
