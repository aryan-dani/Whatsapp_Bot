import { WhatsAppService } from "./whatsapp.service";
import { CatalogService } from "./catalog.service";
import { LLMService } from "./llm.service";

export class MessageHandler {
  static async processMessage(from: string, message: any) {
    const type = message.type;

    if (type === "text") {
      const text = message.text?.body?.toLowerCase().trim();
      console.log(`📩 Text intent recognized: ${text}`);

      // Handle precise intent triggers manually First
      if (text === "hi" || text === "hello") {
        await WhatsAppService.sendInteractiveButtons(
          from,
          "Welcome to the store! How can I help you today?",
          [
            { id: "browse_catalog", title: "🛍️ Browse Catalog" },
            { id: "talk_to_human", title: "🙋 Talk to Human" },
          ],
        );
        return;
      }

      // Very rudimentary Keyword search
      if (text.includes("shoe") || text.includes("shirt")) {
        await this.handleProductSearch(from, text);
        return;
      }

      // If it doesn't match our hardcoded paths, pass to GROQ LLM seamlessly
      const aiResponse = await LLMService.generateStoreAssistantResponse(from, text);
      await WhatsAppService.sendTextMessage(from, aiResponse);
    } else if (type === "interactive") {
      const interactiveType = message.interactive?.type;

      if (interactiveType === "button_reply") {
        const buttonId = message.interactive.button_reply.id;

        console.log(`📩 Interactive Button clicked: ${buttonId}`);

        if (buttonId === "browse_catalog") {
          await WhatsAppService.sendTextMessage(
            from,
            "You can type what you're looking for! For example: 'show me shoes' or 'shirts'.",
          );
        } else if (buttonId === "talk_to_human") {
          await WhatsAppService.sendTextMessage(
            from,
            "Okay, routing you to a human agent. They will reply shortly.",
          );
        } else if (buttonId.startsWith("buy_")) {
          const productId = buttonId.split("buy_")[1];
          const product = CatalogService.getProductById(productId);
          if (product) {
            await WhatsAppService.sendTextMessage(
              from,
              `Great! Added ${product.name} to your cart. That will be $${product.price}. Provide your shipping address to finalize.`,
            );
          }
        }
      }
    }
  }

  private static async handleProductSearch(from: string, query: string) {
    const products = CatalogService.searchProducts(query);

    if (products.length === 0) {
      await WhatsAppService.sendTextMessage(
        from,
        `Sorry, we didn't find anything matching "${query}".`,
      );
      return;
    }

    // Send the top match as an interactive message just to demo
    const topMatch = products[0];
    await WhatsAppService.sendInteractiveButtons(
      from,
      `I found a great match: *${topMatch.name}*\n${topMatch.description}\nPrice: $${topMatch.price}\n\nWould you like to buy it?`,
      [{ id: `buy_${topMatch.id}`, title: `🛒 Buy ${topMatch.name}` }],
    );
  }
}
