require('dotenv').config();

const TelegramBot = require('node-telegram-bot-api');

const token = process.env.TELEGRAM_BOT_TOKEN;

if (!token) {
  console.error('Ошибка: задайте переменную окружения TELEGRAM_BOT_TOKEN или добавьте токен в файл .env.');
  console.error('Пример .env: TELEGRAM_BOT_TOKEN=ваш_токен');
  process.exit(1);
}

const bot = new TelegramBot(token, { polling: true });

// Команда /start обрабатывается отдельно от обработчика message.
bot.onText(/^\/start$/, async (msg) => {
  const chatId = msg.chat.id;

  await bot.sendMessage(chatId, 'Привет, октагон!');
});

// Здесь обрабатываются только обычные сообщения, не команды.
bot.on('message', async (msg) => {
  const text = msg.text || '';

  if (text.startsWith('/')) {
    return;
  }

  // Логика для обычных сообщений может быть добавлена здесь.
});

bot.on('polling_error', (error) => {
  console.error('Polling error:', error.message);
});

console.log('Бот запущен. Напишите ему /start в Telegram.');
