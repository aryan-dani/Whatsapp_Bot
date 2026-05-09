import { Router } from "express";
import {
  verifyWebhook,
  receiveWebhook,
} from "../controllers/webhook.controller";

const router = Router();

// Used for Meta webhook verification
router.get("/", verifyWebhook);

// Used for receiving WhatsApp messages
router.post("/", receiveWebhook);

export default router;
