const OPEN_CHAT = "phronix:open-chatbot";

// Lets any button on the site open the chat panel.
export const openChat = () => window.dispatchEvent(new Event(OPEN_CHAT));

export function onOpenChat(handler) {
  window.addEventListener(OPEN_CHAT, handler);
  return () => window.removeEventListener(OPEN_CHAT, handler);
}
