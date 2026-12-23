// Customer-facing Telegram bot for the FABERLIC store.
//
// Customers get a menu (catalog with prices, payment QR, registration,
// contacts) and can write any question: it is relayed to the admin chat.
// The admin answers by replying (Reply) to the relayed message; the bot
// sends that answer back to the customer. No state is kept between
// requests, so it works on serverless hosting.

import crypto from 'node:crypto';

export interface BotProduct {
  id: string;
  article: string;
  name: string;
  category: string;
  price: number;
  volume?: string;
  inStock: boolean;
}

export interface BotContext {
  token: string;
  adminChatId: string;
  siteUrl: string;
  products: BotProduct[];
}

const WHATSAPP_URL = 'https://wa.me/996555207292';
const INSTAGRAM_URL = 'https://www.instagram.com/zaina_bekova/';
const PAYMENT_PHONE = '+996 555 207 292';

const CATEGORY_LABELS: Record<string, string> = {
  skincare: '🧴 Уход за кожей',
  cosmetics: '💄 Косметика',
  perfumery: '🌸 Парфюмерия',
  supplements: '💊 БАДы и здоровье',
  clothing: '👗 Одежда',
  accessories: '👜 Аксессуары',
  home: '🏠 Для дома',
};

const BTN = {
  catalog: '🛍 Каталог',
  pay: '💳 Оплата',
  register: '🎁 Скидка до 26%',
  ask: '💬 Задать вопрос',
  contacts: '📍 Контакты',
  site: '🌐 Сайт',
};

const MAIN_KEYBOARD = {
  keyboard: [
    [{ text: BTN.catalog }, { text: BTN.pay }],
    [{ text: BTN.register }, { text: BTN.ask }],
    [{ text: BTN.contacts }, { text: BTN.site }],
  ],
  resize_keyboard: true,
  is_persistent: true,
};

const CLIENT_TAG = /#client(-?\d+)/;

export const BOT_COMMANDS = [
  { command: 'start', description: 'Главное меню' },
  { command: 'catalog', description: 'Каталог и цены' },
  { command: 'pay', description: 'Оплата по QR (MBank)' },
  { command: 'register', description: 'Регистрация со скидкой' },
  { command: 'contact', description: 'Связаться с консультантом' },
];

export function webhookSecretFor(token: string): string {
  return crypto.createHash('sha256').update(`faberlic-webhook:${token}`).digest('hex').slice(0, 40);
}

export async function tg(
  token: string,
  method: string,
  body?: Record<string, unknown>
): Promise<{ ok: boolean; result?: any; description?: string }> {
  const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body ?? {}),
    signal: AbortSignal.timeout(8000),
  });
  return (await response.json()) as { ok: boolean; result?: any; description?: string };
}

function formatPrice(value: number): string {
  return `${value.toLocaleString('ru-RU')} сом`;
}

function customerLabel(from: any): string {
  const name = [from?.first_name, from?.last_name].filter(Boolean).join(' ') || 'Без имени';
  return from?.username ? `${name} (@${from.username})` : name;
}

async function sendMenu(ctx: BotContext, chatId: number, firstName?: string) {
  await tg(ctx.token, 'sendMessage', {
    chat_id: chatId,
    text:
      `Здравствуйте${firstName ? `, ${firstName}` : ''}! 👋\n` +
      'Это FABERLIC — кислородная косметика, парфюмерия, здоровье и товары для дома.\n\n' +
      'Выберите, что вас интересует, или просто напишите вопрос — консультант ответит здесь.',
    reply_markup: MAIN_KEYBOARD,
  });
}

async function sendCategories(ctx: BotContext, chatId: number) {
  const counts = new Map<string, number>();
  for (const p of ctx.products) {
    if (p.inStock) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
  }
  const rows = [...counts.entries()].map(([cat, n]) => [
    { text: `${CATEGORY_LABELS[cat] ?? cat} (${n})`, callback_data: `cat:${cat}` },
  ]);
  rows.push([{ text: '🌐 Весь каталог на сайте', url: `${ctx.siteUrl}/#catalog` } as any]);
  await tg(ctx.token, 'sendMessage', {
    chat_id: chatId,
    text: 'Выберите категорию:',
    reply_markup: { inline_keyboard: rows },
  });
}

async function sendCategoryProducts(ctx: BotContext, chatId: number, category: string) {
  const items = ctx.products.filter((p) => p.inStock && p.category === category).slice(0, 20);
  const title = CATEGORY_LABELS[category] ?? category;
  const lines = items.map(
    (p) =>
      `• ${escapeHtml(p.name)}${p.volume ? `, ${escapeHtml(p.volume)}` : ''}\n   арт. ${escapeHtml(p.article)} — <b>${formatPrice(p.price)}</b>`
  );
  await tg(ctx.token, 'sendMessage', {
    chat_id: chatId,
    parse_mode: 'HTML',
    text: items.length
      ? `<b>${escapeHtml(title)}</b>\n\n${lines.join('\n\n')}\n\nЧтобы заказать, оформите заказ на сайте или напишите сюда название и количество.`
      : 'В этой категории сейчас нет товаров в наличии.',
    reply_markup: {
      inline_keyboard: [
        [{ text: '🛒 Заказать на сайте', url: `${ctx.siteUrl}/#catalog` }],
        [{ text: '⬅️ Все категории', callback_data: 'cats' }],
      ],
    },
  });
}

async function sendPayment(ctx: BotContext, chatId: number) {
  const caption =
    '💳 Оплата через MBank\n\n' +
    'Отсканируйте QR в приложении MBank или любого банка с ELQR. ' +
    'С телефона: сохраните это фото и выберите его в приложении банка.\n\n' +
    `Или переведите по номеру: ${PAYMENT_PHONE}\n\n` +
    'После оплаты пришлите сюда скриншот чека и номер заказа.';
  const photo = await tg(ctx.token, 'sendPhoto', {
    chat_id: chatId,
    photo: `${ctx.siteUrl}/payment/mbank-qr.png`,
    caption,
  });
  if (!photo.ok) {
    await tg(ctx.token, 'sendMessage', { chat_id: chatId, text: caption });
  }
}

async function sendRegister(ctx: BotContext, chatId: number) {
  await tg(ctx.token, 'sendMessage', {
    chat_id: chatId,
    text:
      '🎁 Бесплатная регистрация в FABERLIC\n\n' +
      '• скидка от 20% до 26% на всю продукцию\n' +
      '• подарки по Стартовой программе\n' +
      '• возможность онлайн-дохода\n\n' +
      'Оставьте заявку на сайте или напишите сюда своё имя и телефон — консультант поможет зарегистрироваться.',
    reply_markup: {
      inline_keyboard: [
        [{ text: '📝 Заявка на сайте', url: `${ctx.siteUrl}/#business` }],
        [{ text: '💬 WhatsApp', url: WHATSAPP_URL }],
      ],
    },
  });
}

async function sendContacts(ctx: BotContext, chatId: number) {
  await tg(ctx.token, 'sendMessage', {
    chat_id: chatId,
    text: `📍 Персональный консультант FABERLIC\n\nWhatsApp: ${PAYMENT_PHONE}\nИли напишите вопрос прямо здесь.`,
    reply_markup: {
      inline_keyboard: [
        [{ text: '💬 WhatsApp', url: WHATSAPP_URL }],
        [{ text: '📷 Instagram', url: INSTAGRAM_URL }],
        [{ text: '🌐 Сайт', url: ctx.siteUrl }],
      ],
    },
  });
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Relay a customer's message (text, photo, document...) to the admin chat.
async function relayToAdmin(ctx: BotContext, message: any) {
  const chatId = message.chat.id;
  const header = `💬 Клиент: ${customerLabel(message.from)}\n#client${chatId}`;
  const hint = '\n\n↩️ Чтобы ответить, нажмите «Ответить» (Reply) на это сообщение.';
  let relayed;
  if (typeof message.text === 'string') {
    relayed = await tg(ctx.token, 'sendMessage', {
      chat_id: ctx.adminChatId,
      text: `${header}\n\n${message.text.slice(0, 3500)}${hint}`,
    });
  } else {
    relayed = await tg(ctx.token, 'copyMessage', {
      chat_id: ctx.adminChatId,
      from_chat_id: chatId,
      message_id: message.message_id,
      caption: `${header}${message.caption ? `\n\n${String(message.caption).slice(0, 700)}` : ''}${hint}`,
    });
  }
  await tg(ctx.token, 'sendMessage', {
    chat_id: chatId,
    text: relayed.ok
      ? 'Спасибо! Ваше сообщение передано консультанту, ответ придёт сюда. 🙌'
      : `Не удалось передать сообщение. Напишите, пожалуйста, в WhatsApp: ${PAYMENT_PHONE}`,
  });
}

async function handleAdminMessage(ctx: BotContext, message: any) {
  const replied = message.reply_to_message;
  const source = `${replied?.text ?? ''}\n${replied?.caption ?? ''}`;
  const match = source.match(CLIENT_TAG);
  if (!match) {
    await tg(ctx.token, 'sendMessage', {
      chat_id: message.chat.id,
      text:
        'Вы администратор бота FABERLIC.\n\n' +
        'Сообщения клиентов приходят сюда с пометкой #client. ' +
        'Чтобы ответить клиенту, нажмите «Ответить» (Reply) на его сообщение и напишите ответ.',
    });
    return;
  }
  const clientChatId = Number(match[1]);
  const sent =
    typeof message.text === 'string'
      ? await tg(ctx.token, 'sendMessage', {
          chat_id: clientChatId,
          text: `👩‍💼 Консультант FABERLIC:\n\n${message.text}`,
        })
      : await tg(ctx.token, 'copyMessage', {
          chat_id: clientChatId,
          from_chat_id: message.chat.id,
          message_id: message.message_id,
        });
  await tg(ctx.token, 'sendMessage', {
    chat_id: message.chat.id,
    reply_to_message_id: message.message_id,
    text: sent.ok ? '✅ Отправлено клиенту' : `⚠️ Не доставлено: ${sent.description ?? 'ошибка Telegram'}`,
  });
}

export async function handleTelegramUpdate(ctx: BotContext, update: any): Promise<void> {
  const callback = update?.callback_query;
  if (callback) {
    const chatId = callback.message?.chat?.id;
    await tg(ctx.token, 'answerCallbackQuery', { callback_query_id: callback.id });
    if (!chatId) return;
    const data = String(callback.data ?? '');
    if (data === 'cats') await sendCategories(ctx, chatId);
    else if (data.startsWith('cat:')) await sendCategoryProducts(ctx, chatId, data.slice(4));
    return;
  }

  const message = update?.message;
  if (!message?.chat || message.chat.type !== 'private') return;
  const chatId = message.chat.id;

  if (ctx.adminChatId && String(chatId) === String(ctx.adminChatId)) {
    await handleAdminMessage(ctx, message);
    return;
  }

  const text = typeof message.text === 'string' ? message.text.trim() : '';
  const command = text.startsWith('/') ? text.split(/[\s@]/)[0].toLowerCase() : '';

  if (command === '/start' || command === '/menu') return sendMenu(ctx, chatId, message.from?.first_name);
  if (command === '/catalog' || text === BTN.catalog) return sendCategories(ctx, chatId);
  if (command === '/pay' || text === BTN.pay) return sendPayment(ctx, chatId);
  if (command === '/register' || text === BTN.register) return sendRegister(ctx, chatId);
  if (command === '/contact' || text === BTN.contacts) return sendContacts(ctx, chatId);
  if (text === BTN.site) {
    await tg(ctx.token, 'sendMessage', {
      chat_id: chatId,
      text: `🌐 Наш сайт: ${ctx.siteUrl}`,
      reply_markup: { inline_keyboard: [[{ text: 'Открыть сайт', url: ctx.siteUrl }]] },
    });
    return;
  }
  if (text === BTN.ask) {
    await tg(ctx.token, 'sendMessage', {
      chat_id: chatId,
      text: 'Напишите ваш вопрос одним сообщением — консультант ответит здесь. Можно прислать фото или скриншот чека.',
    });
    return;
  }
  if (command) return sendMenu(ctx, chatId, message.from?.first_name);

  if (!ctx.adminChatId) {
    await tg(ctx.token, 'sendMessage', {
      chat_id: chatId,
      text: `Спасибо за сообщение! Для быстрого ответа напишите в WhatsApp: ${PAYMENT_PHONE}`,
      reply_markup: { inline_keyboard: [[{ text: '💬 WhatsApp', url: WHATSAPP_URL }]] },
    });
    return;
  }
  await relayToAdmin(ctx, message);
}

// Point Telegram at this deployment's webhook (once per server instance).
let webhookChecked = false;
export async function ensureWebhook(token: string, siteUrl: string): Promise<void> {
  if (webhookChecked) return;
  webhookChecked = true;
  const secret = webhookSecretFor(token);
  const url = `${siteUrl}/api/telegram/webhook/${secret}`;
  try {
    const info = await tg(token, 'getWebhookInfo');
    if (info.ok && info.result?.url === url) return;
    const set = await tg(token, 'setWebhook', {
      url,
      secret_token: secret,
      allowed_updates: ['message', 'callback_query'],
      drop_pending_updates: false,
    });
    if (!set.ok) {
      console.error('setWebhook failed', set.description);
      webhookChecked = false;
      return;
    }
    await tg(token, 'setMyCommands', { commands: BOT_COMMANDS });
  } catch (err) {
    webhookChecked = false;
    console.error('ensureWebhook failed', err instanceof Error ? err.message : err);
  }
}
