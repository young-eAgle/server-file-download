import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import router from "../routes/router.js";

/*  ==================================>>>>>> ( Setting Up File Download Server  ) <<<<<<=========================   */

// const UPLOAD_ID = path.join(__dirname, "../uploads");

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api", router);

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(
    `Download Apex file Api is running on http://localhost:${PORT}/api`
  );
});

export default app;
