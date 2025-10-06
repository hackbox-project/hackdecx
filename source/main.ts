import express from "express";
import mongoose from "mongoose";
import swaggerUi from "swagger-ui-express";
import routes from "./user/routes";
import { swaggerSpec } from "./user/documentation";

const port = process.env.PORT;
if (!port) throw "Port is not defined.";

const database = process.env.MONGO_URI;
if (!database) throw "Database connection string is not defined.";

const api = express();
api.use(express.json());
api.use("/", routes);
api.use("/documentation", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

mongoose.connect(database).then(() => {
    console.log("Connected to MongoDB");
    api.listen(port, () => { console.log(`Server is running on http://localhost:${port}`); });
}).catch((error) => {
    console.error("Error connecting to MongoDB", error);
});