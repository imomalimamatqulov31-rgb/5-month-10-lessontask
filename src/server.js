require("dotenv").config();
const express = require("express");
const mainRouter = require("./routes/main.routes");
const dbConnection = require("./lib/db.service");
const swaggerUi = require("swagger-ui-express");
const swaggerConfig = require("./lib/swagger.config");

dbConnection().catch(() => process.exit(1));

const app = express()
app.use(express.json())
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerConfig))

app.use("/api", mainRouter)

const PORT = process.env.PORT || 3000;



app.listen(PORT, () => console.log(`Server is runing on ${PORT}`))


