import { Request, Response } from "express";
import { env } from "../config/env";
import { MessageHandler } from "../services/message.handler";

// Used instead of a DB for tracking duplicate messages in memory
const processedMessages = new Set<string>();

export const verifyWebhook = (req: Request, res: Response) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  console.log(
    `🔍 Received Webhook Verification -> Mode: ${mode}, Token: ${token}, Expected Token: ${env.VERIFY_TOKEN}`,
  );

  if (mode === "subscribe" && token === env.VERIFY_TOKEN) {
    console.log("✅ Webhook verified successfully!");
    res.status(200).send(challenge);
  } else {
    console.log("❌ Webhook verification failed!");
    res.sendStatus(403);
  }
};

export const receiveWebhook = async (req: Request, res: Response) => {
  try {
    const body = req.body;

    if (body.object !== "whatsapp_business_account") {
      res.sendStatus(404);
      return;
    }

    const entry = body.entry?.[0];
    const changes = entry?.changes?.[0];
    const value = changes?.value;
    const message = value?.messages?.[0];

    // Mark as received immediately to stop Meta from retrying and spamming
    res.sendStatus(200);

    if (message) {
      const from = message.from;
      const messageId = message.id; // Meta WA_MID

      // WhatsApp Webhooks can hit you twice for the same message. Duplicate protection:
      if (processedMessages.has(messageId)) {
        console.log(`⚠️ Silently ignoring duplicate message ID: ${messageId}`);
        return;
      }
      processedMessages.add(messageId);

      // Cleanup to prevent memory leak since we aren't using a DB yet
      if (processedMessages.size > 1000) processedMessages.clear();

      await MessageHandler.processMessage(from, message);
    }
  } catch (error) {
    console.error("❌ Error handling webhook:", error);
  }
};
