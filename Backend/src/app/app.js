import express from "express";
import cookieParser from "cookie-parser"
import AuthRoute from "../routes/Auth.route.js";
import MsgRoute from "../routes/msg.route.js"

const app = express();

app.use(express.json());
app.use(cookieParser())
app.use(express.urlencoded({ extended: true }));

app.use("/api/v2/auth", AuthRoute);
app.use("/api/v2/msg", MsgRoute);


export default app;
