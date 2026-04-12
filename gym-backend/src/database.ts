import { Pool, QueryResult } from "pg";
import dotenv from "dotenv";

dotenv.config();

export const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "5432"),
  database: process.env.DB_NAME || "gymbdb",
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "newpass",
});

pool.on("error", (err) => {
  console.error("Unexpected error on idle client", err);
  process.exit(-1);
});

export const initDatabase = async (): Promise<void> => {
  try {
    // Tabla de usuarios (para login)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role TEXT DEFAULT 'admin',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Tabla de clientes
    await pool.query(`
      CREATE TABLE IF NOT EXISTS clients (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        phone TEXT NOT NULL,
        date_of_birth DATE,
        gender TEXT,
        address TEXT,
        emergency_contact TEXT,
        emergency_phone TEXT,
        health_issues TEXT,
        has_health_issues BOOLEAN DEFAULT FALSE,
        join_date DATE NOT NULL,
        status TEXT DEFAULT 'active',
        notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Tabla de entrenadores
    await pool.query(`
      CREATE TABLE IF NOT EXISTS trainers (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        phone TEXT NOT NULL,
        specialty TEXT NOT NULL,
        certifications TEXT,
        session_rate DECIMAL(10, 2) DEFAULT 0,
        monthly_rate DECIMAL(10, 2) DEFAULT 0,
        active_clients INTEGER DEFAULT 0,
        rating DECIMAL(3, 2) DEFAULT 0,
        status TEXT DEFAULT 'active',
        image TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Tabla de horarios de entrenadores
    await pool.query(`
      CREATE TABLE IF NOT EXISTS trainer_schedules (
        id SERIAL PRIMARY KEY,
        trainer_id INTEGER NOT NULL,
        day_of_week TEXT NOT NULL,
        start_time TEXT NOT NULL,
        end_time TEXT NOT NULL,
        is_available BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (trainer_id) REFERENCES trainers(id) ON DELETE CASCADE
      )
    `);

    // Tabla de planes de membresía
    await pool.query(`
      CREATE TABLE IF NOT EXISTS membership_plans (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        duration_days INTEGER NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        description TEXT,
        features TEXT,
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Tabla de membresías de clientes
    await pool.query(`
      CREATE TABLE IF NOT EXISTS client_memberships (
        id SERIAL PRIMARY KEY,
        client_id INTEGER NOT NULL,
        plan_id INTEGER NOT NULL,
        start_date DATE NOT NULL,
        end_date DATE NOT NULL,
        status TEXT DEFAULT 'active',
        payment_status TEXT DEFAULT 'pending',
        amount_paid DECIMAL(10, 2) NOT NULL,
        payment_method TEXT,
        notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE,
        FOREIGN KEY (plan_id) REFERENCES membership_plans(id)
      )
    `);

    // Tabla de inventario
    await pool.query(`
      CREATE TABLE IF NOT EXISTS inventory (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        quantity INTEGER NOT NULL DEFAULT 0,
        unit TEXT NOT NULL,
        min_stock INTEGER DEFAULT 0,
        price DECIMAL(10, 2) DEFAULT 0,
        supplier TEXT,
        last_purchase_date DATE,
        notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Tabla de máquinas
    await pool.query(`
      CREATE TABLE IF NOT EXISTS machines (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        brand TEXT,
        model TEXT,
        purchase_date DATE,
        purchase_price DECIMAL(10, 2),
        status TEXT DEFAULT 'operational',
        last_maintenance_date DATE,
        next_maintenance_date DATE,
        maintenance_notes TEXT,
        location TEXT,
        serial_number TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Tabla de mantenimiento de máquinas
    await pool.query(`
      CREATE TABLE IF NOT EXISTS machine_maintenance (
        id SERIAL PRIMARY KEY,
        machine_id INTEGER NOT NULL,
        maintenance_date DATE NOT NULL,
        maintenance_type TEXT NOT NULL,
        description TEXT,
        cost DECIMAL(10, 2) DEFAULT 0,
        performed_by TEXT,
        next_maintenance_date DATE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE
      )
    `);

    // Tabla de finanzas/transacciones
    await pool.query(`
      CREATE TABLE IF NOT EXISTS transactions (
        id SERIAL PRIMARY KEY,
        type TEXT NOT NULL,
        category TEXT NOT NULL,
        amount DECIMAL(10, 2) NOT NULL,
        description TEXT NOT NULL,
        payment_method TEXT,
        reference_id INTEGER,
        reference_type TEXT,
        transaction_date DATE NOT NULL,
        created_by TEXT,
        notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Tabla de control de acceso
    await pool.query(`
      CREATE TABLE IF NOT EXISTS access_logs (
        id SERIAL PRIMARY KEY,
        client_id INTEGER NOT NULL,
        entry_time TIMESTAMP NOT NULL,
        exit_time TIMESTAMP,
        duration_minutes INTEGER,
        notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE
      )
    `);

    // Crear usuario admin por defecto
    try {
      await pool.query(
        `INSERT INTO users (username, email, password, role) 
         SELECT 'admin', 'admin@gym.com', $1, 'admin'
         WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'admin')`,
        ["$2a$10$YQvZ8qVQ9R7Y5Z5Z5Z5Z5eZH8Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5"],
      );
      console.log("✅ Database initialized successfully");
    } catch (err) {
      console.error("Error creating default user:", err);
      throw err;
    }
  } catch (err) {
    console.error("Error initializing database:", err);
    throw err;
  }
};

export default pool;
