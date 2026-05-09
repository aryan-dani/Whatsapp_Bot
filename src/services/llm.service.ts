import Groq from 'groq-sdk';
import { env } from '../config/env';

// Initialize Groq only if the API key is present
const groq = env.GROQ_API_KEY ? new Groq({ apiKey: env.GROQ_API_KEY }) : null;

// Temporary in-memory context store (In Phase 3 this will move to PostgreSQL + Prisma)
const conversationContext = new Map<string, any[]>();

export class LLMService {
  static async generateStoreAssistantResponse(userId: string, userMessage: string): Promise<string> {
    if (!groq) {
      return "The AI system is offline right now. Please add a GROQ_API_KEY to the .env file!";
    }

    // Retrieve or initialize conversation history for this user
    if (!conversationContext.has(userId)) {
      conversationContext.set(userId, [
        {
          role: 'system',
          content: `You are a friendly, concise, and helpful assistant for a clothing and shoe store on WhatsApp. 
          Keep responses under 3 sentences. Use emojis. If someone asks for shoes or shirts, tell them to type 'show me shoes'.`
        }
      ]);
    }

    const messages = conversationContext.get(userId)!;
    messages.push({ role: 'user', content: userMessage });

    try {
      // Use a current, supported fast model
      const completion = await groq.chat.completions.create({
        messages: messages,
        model: 'llama-3.1-8b-instant',
        temperature: 0.7,
        max_tokens: 150,
      });

      const responseText = completion.choices[0]?.message?.content || "Sorry, I'm having trouble thinking right now.";
      
      // Save AI reply to context
      messages.push({ role: 'assistant', content: responseText });
      
      // Keep context lean (e.g. last 10 messages)
      if (messages.length > 11) {
         conversationContext.set(userId, [messages[0], ...messages.slice(-10)]);
      }

      return responseText;
    } catch (error) {
      console.error('Groq Error:', error);
      return "Whoops! My brain (LLM) encountered an error.";
    }
  }
}
