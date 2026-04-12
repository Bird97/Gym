import swaggerJSDoc from "swagger-jsdoc";
import path from "path";

const isProduction = process.env.NODE_ENV === "production";
const apisPath = isProduction ? ["./dist/routes/*.js"] : ["./src/routes/*.ts"];

const options: swaggerJSDoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Gym API",
      version: "1.0.0",
      description: "Documentación de la API para el sistema del gimnasio",
    },
    servers: [
      {
        url: process.env.BASE_URL || "http://localhost:3001",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Token JWT obtenido del endpoint /api/auth/login",
        },
      },
    },
  },
  apis: apisPath,
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;
