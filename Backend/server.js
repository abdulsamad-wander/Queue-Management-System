import express from "express";
import "dotenv/config";
import connectDb from "./mongo/db.js";
import userRouter from "./routes/userRoutes.js";
import cors from "cors";

const app = express();
const port = process.env.port || 8000;

app.use(express.json());

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use("/user", userRouter);

app.listen(port, () => {
    connectDb();
    console.log(`app is listening at ${port}`);
});
