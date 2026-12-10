

require("dotenv").config();
const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const path = require("path");
const upload = require("./config/multerconfing");
require("./config/mangodb-connection");

// ------------------- App Init -------------------
const app = express();

// ------------------- Middlewares -------------------
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "https://illustrious-florentine-404b6f.netlify.app",
      "https://xweb-78sdk5pb0-kiranthakurcoders-projects.vercel.app",
      "https://my-x-eosin.vercel.app",
    ],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
// app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));

// ------------------- Routes -------------------
const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/postRoutes");
const userRoutes = require("./routes/userRoutes");

app.use("/auth", authRoutes);
app.use("/create", postRoutes);
app.use("/admin", userRoutes);

app.use((err, req, res, next) => {
  console.error("ERROR:", err.message);
  res.status(400).json({ success: false, message: err.message });
});

// ------------------- Start Server -------------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on: http://localhost:${PORT}`);
});
