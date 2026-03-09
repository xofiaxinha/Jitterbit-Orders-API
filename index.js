import express from "express";
import "dotenv/config";
import router from "./routes/orderRoutes.js";

const app = express();

app.use(express.json()); // Para receber JSON
app.use("/", router);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
