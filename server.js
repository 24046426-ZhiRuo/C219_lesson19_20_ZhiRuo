const cors = require("cors");

const allowedOrigins = [
  "http://localhost:3000",
  "https://card-app-smoky.vercel.app",
  // "https://YOUR-frontend.onrender.com"
];

const cors = require("cors");

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://card-app-smoky.vercel.app"
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);
