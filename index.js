const TelegramBot = require('node-telegram-bot-api');

const token = process.env.TELEGRAM_BOT_TOKEN;

if (!token) {
  console.error('Ошибка: задайте переменную окружения TELEGRAM_BOT_TOKEN.');
  console.error('Пример: TELEGRAM_BOT_TOKEN="ваш_токен" npm start');
  process.exit(1);
}

const bot = new TelegramBot(token, { polling: true });
const greetedChats = new Set();

bot.on('message', async (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text || '';

  if (text === '/start' || !greetedChats.has(chatId)) {
    greetedChats.add(chatId);
    await bot.sendMessage(chatId, 'Привет, октагон!');
  }
});

bot.on('polling_error', (error) => {
  console.error('Polling error:', error.message);
});

console.log('Бот запущен. Напишите ему /start в Telegram.');
