import express from "express";
import cors from "cors";
import "dotenv/config"
import connectDB from "./config/connectDB.js";
import registerRoute from "./routes/userRoute.js";
import customerRoute from "./routes/customerRoute.js";
import productRoute from "./routes/productRoute.js";
import invoiceRoute from "./routes/invoiceRoute.js";
import dashboardRoute from "./routes/dashboardRoute.js";
import reportRoute from "./routes/reportRoutes.js";


const app = express();
const port = 4000 || process.env.PORT;
connectDB();

app.use(express.json());
app.use(cors());

app.use("/api", registerRoute);
app.use("/api", customerRoute);
app.use("/api", productRoute);
app.use("/api", invoiceRoute);
app.use("/api", dashboardRoute);
app.use("/api", reportRoute);

app.use("/", (req, res) => {
  res.send("API WORKING")
})


app.listen(port, () => {
  console.log(`Server Running At Port http://localhost:${port}`)
})