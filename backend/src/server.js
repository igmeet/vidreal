import express from "express"; //  web framework hai jo APIs, routes, servers banane
import "dotenv/config"; // automatically call dotenv.config() ko
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import path from "path";

import authRoutes from "./routes/auth.route.js"
import userRoutes from "./routes/user.route.js"
import chatRoutes from "./routes/chat.route.js"

import { connectDB } from "./lib/db.js";

const app= express(); //middleware, routes, etc. define kar sakte ho.
const PORT = process.env.PORT;

const  __dirname = path.resolve();

// behind Render's proxy — so rate-limits see the real client IP, not the proxy IP
app.set("trust proxy", 1);

// security headers (CSP tuned for our avatar/flag CDNs + Stream WebRTC/websockets)
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", "data:", "blob:", "https:"],
        mediaSrc: ["'self'", "blob:", "https:"],
        connectSrc: ["'self'", "https:", "wss:"],
        fontSrc: ["'self'", "https:", "data:"],
        workerSrc: ["'self'", "blob:"],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
      },
    },
    crossOriginEmbedderPolicy: false, // allow external avatar/flag images
  })
);

// general API rate limit — generous so normal app usage never hits it
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 500,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many requests, please try again later" },
});

// strict limit on auth endpoints — stops password brute-force
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many attempts, please try again in 15 minutes" },
});

app.use("/api", apiLimiter);
app.use("/api/auth/login", authLimiter);
app.use("/api/auth/signup", authLimiter);

app.use(cors({
   origin: process.env.CLIENT_URL || "http://localhost:5173",
   credentials: true // allow frontend to send cookies
})
);

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/chat", chatRoutes);


if(process.env.NODE_ENV === "production") {
   app.use(express.static(path.join(__dirname, "../frontend/dist")));

   app.get("*", (req,res)=> {
      res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
   }) 
}


app.listen(PORT, ()=> {
   console.log(`Server is runnning on this port ${PORT}`);
   connectDB(); //server start hote hi database bhi connect ho jaye.
});
