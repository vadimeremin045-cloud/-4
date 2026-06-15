require('dotenv').config();

const TelegramBot = require('node-telegram-bot-api');

const token = process.env.TELEGRAM_BOT_TOKEN;

if (!token) {
  console.error('Ошибка: задайте переменную окружения TELEGRAM_BOT_TOKEN или добавьте токен в файл .env.');
  console.error('Пример .env: TELEGRAM_BOT_TOKEN=ваш_токен');
  process.exit(1);
}

const bot = new TelegramBot(token, { polling: true });
const greetedChats = new Set();

async function sendGreeting(chatId) {
  greetedChats.add(chatId);
  await bot.sendMessage(chatId, 'Привет, октагон!');
}

// Команда /start обрабатывается отдельно от общего хэндлера message.
bot.onText(/^\/start$/, async (msg) => {
  const chatId = msg.chat.id;
  await sendGreeting(chatId);
});

// Общий обработчик обычных сообщений.
bot.on('message', async (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text || '';

  // Команды не обрабатываем здесь — для /start есть отдельный обработчик выше.
  if (text.startsWith('/')) {
    return;
  }

  // Если пользователь написал первым сообщением не /start, тоже приветствуем его один раз.
  if (!greetedChats.has(chatId)) {
    await sendGreeting(chatId);
  }
});

bot.on('polling_error', (error) => {
  console.error('Polling error:', error.message);
});

console.log('Бот запущен. Напишите ему /start в Telegram.');
