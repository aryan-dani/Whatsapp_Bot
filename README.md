# WhatsApp Commerce & Support Bot

A production-grade, locally runnable WhatsApp chatbot backend built with Node.js, TypeScript, and Express. This system strictly uses the official **Meta WhatsApp Cloud API** and features interactive UI elements, a mock product catalog, and an AI fallback powered by **Groq (Llama 3.1)**.

## Features
- **Official Meta Cloud API**: No scraping or unofficial headless browser libraries.
- **Webhook Verification**: Fully compliant `GET /webhook` hub challenge.
- **Robust Payload Parsing**: Safe optional chaining to extract nested Meta payloads.
- **Duplicate Protection**: In-memory caching to prevent WhatsApp's retry mechanism from spamming users.
- **Interactive UI**: Sends WhatsApp Interactive Buttons for intuitive user selections.
- **Conversational AI Fallback**: Integrates `groq-sdk` with `llama-3.1-8b-instant` to handle out-of-bounds user intents and chit-chat seamlessly.
- **Modular Architecture**: Separated controllers, routes, config, and services.
- **Strict Environment Validation**: Uses `zod` to guarantee runtime safety.

---

## Tech Stack
- **Backend:** Node.js, Express, TypeScript
- **Validation:** Zod, dotenv
- **AI Integration:** Groq SDK
- **ORM:** Prisma *(Prepared for Phase 3 DB integration)*
- **Local Tunneling:** Ngrok

---

## 🚀 Setup & Installation Guide

### 1. Prerequisites
- [Node.js](https://nodejs.org/en/) (v18+)
- A [Meta Developer Account](https://developers.facebook.com/)
- A WhatsApp Cloud API app setup with a test phone number.
- [Ngrok](https://ngrok.com/) installed and authenticated.
- A [Groq API Key](https://console.groq.com/keys).

### 2. Clone & Install
```bash
git clone <your-repo-url>
cd Whatsapp_Bot
npm install
```

### 3. Environment Variables
Create a `.env` file in the root of the project:
```env
PORT=8080

# Meta WhatsApp Cloud API credentials
WHATSAPP_TOKEN="EAAO..."       # Get this from your Meta App -> WhatsApp -> API Setup
PHONE_NUMBER_ID="1069..."      # Get this from your Meta App -> WhatsApp -> API Setup
VERIFY_TOKEN="aryan_bot_123"   # You define this yourself (must match what you enter in Meta)

# AI Fallback (Optional but recommended)
GROQ_API_KEY="gsk_..."         # Get this from console.groq.com
```

### 4. Start the Application
To run the server with hot-reloading:
```bash
npm run dev
```

### 5. Expose Locally via Ngrok
Open a new terminal and expose port 8080:
```bash
ngrok http 8080
```
Copy the forwarding URL (e.g., `https://xxxx-xxxx.ngrok-free.dev`).

### 6. Configure Meta Webhook
1. Go to your [Meta App Dashboard](https://developers.facebook.com/apps).
2. Navigate to **WhatsApp > Configuration**.
3. Under **Webhook**, click "Edit".
4. Enter your Ngrok URL appended with `/webhook` (e.g., `https://xxxx-xxxx.ngrok-free.dev/webhook`).
5. Enter your `VERIFY_TOKEN` (`aryan_bot_123`).
6. Click **Verify and Save**.
7. In the Webhook fields list below, find **`messages`** and check **Subscribe**.

---

## 🧪 Testing the Bot
1. Send a text to the Meta test number from your personal WhatsApp.
2. Send exactly **`Hi`** to see the Interactive Buttons.
3. Send **`show me some shoes`** to see the Catalog mock lookup.
4. Send **`What do you guys sell?`** to see the Groq LLM dynamically answer you!

## Project Structure
```text
src/
├── config/
│   └── env.ts                  # Zod validation & dotenv loader
├── controllers/
│   └── webhook.controller.ts   # Meta Webhook logic
├── routes/
│   └── webhook.routes.ts       # Express router
├── services/
│   ├── whatsapp.service.ts     # Meta Cloud API wrapper
│   ├── message.handler.ts      # Intent routing engine
│   ├── catalog.service.ts      # Mock product DB
│   └── llm.service.ts          # Groq Llama 3 integration
├── db/
│   └── prisma.ts               # Prisma client singleton
└── index.ts                    # Application bootstrap
```

## Upcoming Phases
- PostgreSQL & Prisma integration for maintaining persistent connection state and saving order histories.
- Secure human-takeover mode.
```
