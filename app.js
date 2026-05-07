const express = require("express");
const swaggerDocument = require("./swagger/index");
const swaggerUi = require("swagger-ui-express");
const app = express();
const port = 4000;
const cors = require("cors");
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.use(express.json());

app.use(express.urlencoded({ extended: true }));
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.listen(port, () => console.log("Serveur lancé", +port));
