import { WhatsAppService } from "./src/services/whatsapp.service";

WhatsAppService.sendInteractiveButtons("918668205450", "Test interactive", [
  { id: "1", title: "Btn 1" },
])
  .then(() => console.log("success interactive"))
  .catch(console.error);
