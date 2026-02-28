import sqlite3 from "sqlite3";
import path from "path";

const DB_PATH = process.env.DATABASE_PATH || "./database.sqlite";

export const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error("Error opening database:", err);
  } else {
    console.log("📦 Connected to SQLite database");
  }
});

export const initDatabase = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Tabla de usuarios (para login)
      db.run(`
        CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          username TEXT UNIQUE NOT NULL,
          email TEXT UNIQUE NOT NULL,
          password TEXT NOT NULL,
          role TEXT DEFAULT 'admin',
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Tabla de clientes
      db.run(`
        CREATE TABLE IF NOT EXISTS clients (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          email TEXT UNIQUE NOT NULL,
          phone TEXT NOT NULL,
          date_of_birth DATE,
          gender TEXT,
          address TEXT,
          emergency_contact TEXT,
          emergency_phone TEXT,
          health_issues TEXT,
          has_health_issues BOOLEAN DEFAULT 0,
          join_date DATE NOT NULL,
          status TEXT DEFAULT 'active',
          notes TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Tabla de entrenadores
      db.run(`
        CREATE TABLE IF NOT EXISTS trainers (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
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
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Tabla de horarios de entrenadores
      db.run(`
        CREATE TABLE IF NOT EXISTS trainer_schedules (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          trainer_id INTEGER NOT NULL,
          day_of_week TEXT NOT NULL,
          start_time TEXT NOT NULL,
          end_time TEXT NOT NULL,
          is_available BOOLEAN DEFAULT 1,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (trainer_id) REFERENCES trainers(id) ON DELETE CASCADE
        )
      `);

      // Tabla de planes de membresía
      db.run(`
        CREATE TABLE IF NOT EXISTS membership_plans (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          duration_days INTEGER NOT NULL,
          price DECIMAL(10, 2) NOT NULL,
          description TEXT,
          features TEXT,
          is_active BOOLEAN DEFAULT 1,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Tabla de membresías de clientes
      db.run(`
        CREATE TABLE IF NOT EXISTS client_memberships (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          client_id INTEGER NOT NULL,
          plan_id INTEGER NOT NULL,
          start_date DATE NOT NULL,
          end_date DATE NOT NULL,
          status TEXT DEFAULT 'active',
          payment_status TEXT DEFAULT 'pending',
          amount_paid DECIMAL(10, 2) NOT NULL,
          payment_method TEXT,
          notes TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE,
          FOREIGN KEY (plan_id) REFERENCES membership_plans(id)
        )
      `);

      // Tabla de inventario
      db.run(`
        CREATE TABLE IF NOT EXISTS inventory (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          category TEXT NOT NULL,
          quantity INTEGER NOT NULL DEFAULT 0,
          unit TEXT NOT NULL,
          min_stock INTEGER DEFAULT 0,
          price DECIMAL(10, 2) DEFAULT 0,
          supplier TEXT,
          last_purchase_date DATE,
          notes TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Tabla de máquinas
      db.run(`
        CREATE TABLE IF NOT EXISTS machines (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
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
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Tabla de mantenimiento de máquinas
      db.run(`
        CREATE TABLE IF NOT EXISTS machine_maintenance (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          machine_id INTEGER NOT NULL,
          maintenance_date DATE NOT NULL,
          maintenance_type TEXT NOT NULL,
          description TEXT,
          cost DECIMAL(10, 2) DEFAULT 0,
          performed_by TEXT,
          next_maintenance_date DATE,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (machine_id) REFERENCES machines(id) ON DELETE CASCADE
        )
      `);

      // Tabla de finanzas/transacciones
      db.run(`
        CREATE TABLE IF NOT EXISTS transactions (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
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
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Tabla de control de acceso
      db.run(`
        CREATE TABLE IF NOT EXISTS access_logs (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          client_id INTEGER NOT NULL,
          entry_time DATETIME NOT NULL,
          exit_time DATETIME,
          duration_minutes INTEGER,
          notes TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE
        )
      `);

      // Crear usuario admin por defecto
      db.run(
        `
        INSERT OR IGNORE INTO users (id, username, email, password, role)
        VALUES (1, 'admin', 'admin@gym.com', '$2a$10$YQvZ8qVQ9R7Y5Z5Z5Z5Z5eZH8Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5', 'admin')
      `,
        (err) => {
          if (err) {
            console.error("Error creating default user:", err);
            reject(err);
          } else {
            console.log("✅ Database initialized successfully");
            resolve();
          }
        }
      );
    });
  });
};

export default db;
