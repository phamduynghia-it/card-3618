// Khi xem mẫu trực tiếp, nội dung gốc nằm trong noi-dung.js.
const cardSettings = {"messages":["Merry christmas","Giáng Sinh An Lành","Luôn vui vẻ","yêu đời"],"messageIntervalMs":"5500","finalText":"Từ Lam Decore","backgroundText":"M e r r y c h r i s t m a s","backgroundColor":"#ffa3e0","textColor":"#b3ccff","heartColor":"#ff69b4","music":"./assets/user_music.mp3"};

function toRgb(hex, fallback) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return fallback;
  const [r, g, b] = hex.slice(1).match(/../g).map(channel => parseInt(channel, 16));
  return { r, g, b };
}

const messageIntervalMs = Number(cardSettings.messageIntervalMs ?? countdownContent.messageIntervalMs);
const cardContent = {
  ...countdownContent,
  ...cardSettings,
  backgroundText: (cardSettings.backgroundText ?? countdownContent.backgroundText) || " ",
  messages: (cardSettings.messages ?? countdownContent.messages).filter(message => message.trim()),
  messageIntervalMs: Number.isFinite(messageIntervalMs) && messageIntervalMs > 0
    ? Math.min(7600, Math.max(3000, messageIntervalMs))
    : 3800,
  textColor: toRgb(cardSettings.textColor, countdownContent.textColor),
  heartColor: toRgb(cardSettings.heartColor, countdownContent.heartColor),
  music: cardSettings.music || ""
};
