// Importing essentials
const express = require("express");
require("dotenv").config();
const cors = require("cors");
const app = express();
const { PORT } = require("./config/server.config");
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const dbConnection = require("./config/dbConnection.config");
const userRouter = require("./routes/auth.route");
const productRouter = require("./routes/product.route");
const orderRouter = require("./routes/order.route");
const errorHandler = require("./utils/errorHandler");

// CORS
app.use(cors());
// express.json middleware
app.use(express.json());
// Health route
app.get("/", (req, res)=>{
    res.status(200).json({
        "status": "OK",
        "message": "API Running"
    });
})

// Defining endpoints
app.use("/", userRouter);
app.use("/", productRouter);
app.use("/", orderRouter);

app.use(errorHandler);

// Connecting Database
dbConnection();
// Server 
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
}); 