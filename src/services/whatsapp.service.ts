import { env } from "../config/env";

export class WhatsAppService {
  private static readonly API_URL = `https://graph.facebook.com/v25.0/${env.PHONE_NUMBER_ID}/messages`;

  private static async makeRequest(payload: any) {
    try {
      const response = await fetch(this.API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.WHATSAPP_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error(
          "❌ Failed to send WhatsApp message:",
          JSON.stringify(errorData, null, 2),
        );
        throw new Error("Failed to send WhatsApp message");
      }

      const data = await response.json();
      console.log(`📤 Sent message to ${payload.to}`);
      return data;
    } catch (error) {
      console.error("Error in WhatsAppService:", error);
      throw error;
    }
  }

  static async sendTextMessage(to: string, text: string) {
    return this.makeRequest({
      messaging_product: "whatsapp",
      to,
      type: "text",
      text: { body: text },
    });
  }

  static async sendInteractiveButtons(
    to: string,
    text: string,
    buttons: { id: string; title: string }[],
  ) {
    // Meta enforces a strict limit of 3 buttons max per message
    const formattedButtons = buttons.slice(0, 3).map((btn) => ({
      type: "reply",
      reply: {
        id: btn.id,
        title: btn.title,
      },
    }));

    return this.makeRequest({
      messaging_product: "whatsapp",
      to,
      type: "interactive",
      interactive: {
        type: "button",
        body: { text },
        action: {
          buttons: formattedButtons,
        },
      },
    });
  }
}
