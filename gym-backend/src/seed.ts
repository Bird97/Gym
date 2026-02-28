import bcrypt from "bcryptjs";
import db from "./database";

export const seedDatabase = async () => {
  console.log("🌱 Seeding database...");

  // Password hash para "admin123"
  const adminPassword = await bcrypt.hash("admin123", 10);

  // Insertar clientes de ejemplo
  const clients = [
    [
      "María González",
      "maria@email.com",
      "+57 312 1234567",
      "1990-05-15",
      "Femenino",
      "Calle 123 #45-67",
      "Juan González",
      "+57 312 7654321",
      "Asma leve",
      1,
      "2024-01-15",
      "active",
    ],
    [
      "Carlos Ruiz",
      "carlos@email.com",
      "+57 310 9876543",
      "1985-08-20",
      "Masculino",
      "Carrera 45 #23-12",
      "Ana Ruiz",
      "+57 310 1234567",
      "",
      0,
      "2023-11-20",
      "active",
    ],
    [
      "Ana Martínez",
      "ana@email.com",
      "+57 315 4567890",
      "1995-03-10",
      "Femenino",
      "Avenida 12 #34-56",
      "Pedro Martínez",
      "+57 315 0987654",
      "",
      0,
      "2024-06-10",
      "active",
    ],
    [
      "Luis Torres",
      "luis@email.com",
      "+57 318 2345678",
      "1988-12-05",
      "Masculino",
      "Transversal 8 #90-12",
      "Rosa Torres",
      "+57 318 8765432",
      "Diabetes tipo 2",
      1,
      "2024-03-05",
      "expired",
    ],
  ];

  for (const client of clients) {
    db.run(
      `INSERT INTO clients (name, email, phone, date_of_birth, gender, address, emergency_contact, emergency_phone, health_issues, has_health_issues, join_date, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      client
    );
  }

  // Insertar entrenadores de ejemplo
  const trainers = [
    [
      "Carlos Rodríguez",
      "carlos@gym.com",
      "+57 312 456 7890",
      "Musculación y Fuerza",
      "Personal Trainer ISSA, Nutrición Deportiva",
      50000,
      180000,
      12,
      4.9,
      "active",
      "/athletic-trainer.png",
    ],
    [
      "María González",
      "maria.t@gym.com",
      "+57 310 123 4567",
      "Yoga y Flexibilidad",
      "Yoga Alliance 200h, Pilates Mat",
      45000,
      160000,
      15,
      5.0,
      "active",
      "/yoga-trainer.jpg",
    ],
    [
      "Luis Martínez",
      "luis@gym.com",
      "+57 315 789 0123",
      "CrossFit y HIIT",
      "CrossFit Level 2, NSCA-CPT",
      60000,
      220000,
      8,
      4.8,
      "active",
      "/crossfit-trainer.png",
    ],
    [
      "Ana Sánchez",
      "ana.s@gym.com",
      "+57 318 234 5678",
      "Funcional y Rehabilitación",
      "Fisioterapia, Entrenamiento Funcional",
      55000,
      200000,
      10,
      4.7,
      "active",
      "/diverse-fitness-trainer.png",
    ],
  ];

  for (const trainer of trainers) {
    db.run(
      `INSERT INTO trainers (name, email, phone, specialty, certifications, session_rate, monthly_rate, active_clients, rating, status, image)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      trainer
    );
  }

  // Insertar planes de membresía
  const plans = [
    [
      "Semanal",
      7,
      25000,
      "Acceso ilimitado por 7 días",
      "Acceso al gimnasio, Clases grupales",
      1,
    ],
    [
      "Quincenal",
      15,
      45000,
      "Acceso ilimitado por 15 días",
      "Acceso al gimnasio, Clases grupales, Asesoría básica",
      1,
    ],
    [
      "Mensual",
      30,
      80000,
      "Acceso ilimitado por 1 mes",
      "Acceso al gimnasio, Clases grupales, Asesoría nutricional, 1 sesión personal",
      1,
    ],
    [
      "Trimestral",
      90,
      210000,
      "Acceso ilimitado por 3 meses",
      "Todo lo anterior, 3 sesiones personales, Descuento en productos",
      1,
    ],
    [
      "Anual",
      365,
      720000,
      "Acceso ilimitado por 1 año",
      "Todo lo anterior, Entrenamiento personalizado, Invitado gratis 1 vez al mes",
      1,
    ],
  ];

  for (const plan of plans) {
    db.run(
      `INSERT INTO membership_plans (name, duration_days, price, description, features, is_active)
       VALUES (?, ?, ?, ?, ?, ?)`,
      plan
    );
  }

  // Insertar inventario
  const inventory = [
    [
      "Proteína Whey",
      "Suplementos",
      15,
      "unidad",
      5,
      85000,
      "NutriSport",
      "2024-01-15",
      "Sabor chocolate",
    ],
    [
      "Creatina",
      "Suplementos",
      20,
      "unidad",
      8,
      45000,
      "NutriSport",
      "2024-01-20",
      "Monohidrato",
    ],
    [
      "Toallas",
      "Accesorios",
      50,
      "unidad",
      20,
      8000,
      "TextilGym",
      "2024-02-01",
      "Toallas pequeñas",
    ],
    [
      "Bandas Elásticas",
      "Equipamiento",
      12,
      "set",
      5,
      35000,
      "FitPro",
      "2024-01-10",
      "Set de 5 bandas",
    ],
    [
      "Guantes Gym",
      "Accesorios",
      8,
      "par",
      3,
      25000,
      "GymGear",
      "2024-02-10",
      "Talla M/L",
    ],
  ];

  for (const item of inventory) {
    db.run(
      `INSERT INTO inventory (name, category, quantity, unit, min_stock, price, supplier, last_purchase_date, notes)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      item
    );
  }

  // Insertar máquinas
  const machines = [
    [
      "Caminadora Pro",
      "Cardio",
      "TechnoGym",
      "Run 700",
      "2023-06-15",
      15000000,
      "operational",
      "2024-12-01",
      "2025-06-01",
      "Funcionamiento óptimo",
      "Zona Cardio",
      "TG-RUN-700-001",
    ],
    [
      "Bicicleta Estática",
      "Cardio",
      "Life Fitness",
      "IC7",
      "2023-08-20",
      8000000,
      "operational",
      "2024-11-15",
      "2025-05-15",
      "",
      "Zona Cardio",
      "LF-IC7-002",
    ],
    [
      "Press de Pecho",
      "Fuerza",
      "Hammer Strength",
      "MTS",
      "2023-05-10",
      12000000,
      "operational",
      "2024-10-20",
      "2025-04-20",
      "",
      "Zona de Pesas",
      "HS-MTS-003",
    ],
    [
      "Máquina de Remo",
      "Cardio",
      "Concept2",
      "Model D",
      "2023-07-01",
      3500000,
      "maintenance",
      "2024-12-10",
      "2025-03-10",
      "Requiere cambio de cadena",
      "Zona Cardio",
      "C2-MD-004",
    ],
  ];

  for (const machine of machines) {
    db.run(
      `INSERT INTO machines (name, category, brand, model, purchase_date, purchase_price, status, last_maintenance_date, next_maintenance_date, maintenance_notes, location, serial_number)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      machine
    );
  }

  console.log("✅ Database seeded successfully");
};

// Ejecutar si se llama directamente
if (require.main === module) {
  import("./database").then(({ initDatabase }) => {
    initDatabase().then(() => {
      seedDatabase().then(() => {
        console.log("🎉 Done!");
        process.exit(0);
      });
    });
  });
}

export default seedDatabase;
