import "dotenv/config";
import app from "./src/app/app.js";
import connectDB from "./src/config/db.config.js";

const port = process.env.PORT;
connectDB();

app.listen(port, () => {
  console.log("Server is running", port);
});
