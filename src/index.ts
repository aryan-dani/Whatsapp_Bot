import express from "express";
import { env } from "./config/env";
import webhookRoutes from "./routes/webhook.routes";

const app = express();

app.use(express.json());

// Routes
app.use("/webhook", webhookRoutes);

app.get("/", (req, res) => {
  res.send("WhatsApp Bot is running!");
});

app.listen(env.PORT, () => {
  console.log(`🚀 Server is running on port ${env.PORT}`);
});
