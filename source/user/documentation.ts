import swaggerJSDoc from "swagger-jsdoc";

const port = process.env.PORT;
if (!port) throw "Port is not defined.";

export const swaggerSpec = swaggerJSDoc({
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Agora User Service API",
            version: "1.0.0",
            description: "Documentation for the Agora User Microservice",
        },
        servers: [{ url: `http://localhost:${port}` }],
    },
    apis: ["./routes.ts"],
});