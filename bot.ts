// Customer-facing Telegram bot for the FABERLIC store.
//
// Customers can browse the catalog and order products, sign up as a
// FABERLIC consultant, book a visit to the office (free consultation,
// registration, order pickup...), get the payment QR, or write any
// question. Requests and questions go to the admin chat; the admin answers
// a customer by replying (Reply) to that customer's message.
//
// Nothing is stored between requests (it runs on serverless hosting):
// multi-step flows keep their state in inline-button data and in the text
// of the bot's ForceReply prompts.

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
  /** Extra delivery of new leads (e.g. email); Telegram admin chat is handled here. */
  onLead?: (text: string) => Promise<boolean>;
}

// ---- Business details -----------------------------------------------------

const WHATSAPP_URL = 'https://wa.me/996555207292';
const INSTAGRAM_URL = 'https://www.instagram.com/zaina_bekova/';
const PHONE = '+996 555 207 292';
const OFFICE_ADDRESS = 'г. Бишкек, 7 мкр, дом 53 Б';
const OFFICE_MAP_URL = 'https://2gis.kg/bishkek/search/7%20%D0%BC%D0%BA%D1%80%2053%D0%B1';
// Office hours for bookings: Monday–Saturday, first and last slot (hour).
const OFFICE_DAYS = [1, 2, 3, 4, 5, 6];
const FIRST_SLOT = 10;
const LAST_SLOT = 17;
const BOOKING_DAYS_AHEAD = 7;
const TZ_OFFSET_HOURS = 6; // Asia/Bishkek

const CATEGORY_LABELS: Record<string, string> = {
  skincare: '🧴 Уход за кожей',
  cosmetics: '💄 Косметика',
  perfumery: '🌸 Парфюмерия',
  supplements: '💊 БАДы и здоровье',
  clothing: '👗 Одежда',
  accessories: '👜 Аксессуары',
  home: '🏠 Для дома',
};

const BOOKING_PURPOSES: Record<string, string> = {
  consult: 'Бесплатная консультация',
  reg: 'Регистрация в компании',
  care: 'Подбор ухода и косметики',
  pickup: 'Получить заказ',
};

const BTN = {
  catalog: '🛍 Каталог',
  book: '📅 Запись в офис',
  register: '🎁 Регистрация',
  pay: '💳 Оплата',
  ask: '💬 Задать вопрос',
  contacts: '📍 Контакты',
};

const MAIN_KEYBOARD = {
  keyboard: [
    [{ text: BTN.catalog }, { text: BTN.book }],
    [{ text: BTN.register }, { text: BTN.pay }],
    [{ text: BTN.ask }, { text: BTN.contacts }],
  ],
  resize_keyboard: true,
  is_persistent: true,
};

// First lines of ForceReply prompts; a customer's reply to one of them
// continues that flow.
const PROMPT = {
  register: '📝 Регистрация в FABERLIC',
  order: '🛒 Заказ',
  booking: '📅 Запись в офис',
};

const CLIENT_TAG = /#client(-?\d+)/;

export const BOT_COMMANDS = [
  { command: 'start', description: 'Главное меню' },
  { command: 'catalog', description: 'Каталог и покупка товаров' },
  { command: 'book', description: 'Записаться в офис' },
  { command: 'register', description: 'Регистрация со скидкой до 26%' },
  { command: 'pay', description: 'Оплата по QR (MBank)' },
  { command: 'contact', description: 'Контакты и адрес офиса' },
];

// ---- Telegram helpers -----------------------------------------------------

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

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function formatPrice(value: number): string {
  return `${value.toLocaleString('ru-RU')} сом`;
}

function customerLabel(from: any): string {
  const name = [from?.first_name, from?.last_name].filter(Boolean).join(' ') || 'Без имени';
  return from?.username ? `${name} (@${from.username})` : name;
}

function clientHeader(message: any): string {
  return `Клиент: ${customerLabel(message.from)}\n#client${message.chat.id}`;
}

const REPLY_HINT = '\n\n↩️ Чтобы ответить клиенту, нажмите «Ответить» (Reply) на это сообщение.';

async function toAdmin(ctx: BotContext, text: string): Promise<boolean> {
  let delivered = false;
  if (ctx.adminChatId) {
    const res = await tg(ctx.token, 'sendMessage', { chat_id: ctx.adminChatId, text: text + REPLY_HINT });
    delivered = res.ok;
  }
  if (ctx.onLead) {
    const emailed = await ctx.onLead(text).catch(() => false);
    delivered = delivered || emailed;
  }
  return delivered;
}

// Show a step: edit the message the button belongs to, or send a new one.
async function showStep(ctx: BotContext, chatId: number, messageId: number | undefined, text: string, keyboard: any) {
  if (messageId) {
    const edited = await tg(ctx.token, 'editMessageText', {
      chat_id: chatId,
      message_id: messageId,
      text,
      parse_mode: 'HTML',
      reply_markup: { inline_keyboard: keyboard },
    });
    if (edited.ok) return;
  }
  await tg(ctx.token, 'sendMessage', {
    chat_id: chatId,
    text,
    parse_mode: 'HTML',
    reply_markup: { inline_keyboard: keyboard },
  });
}

async function askReply(ctx: BotContext, chatId: number, text: string, placeholder: string) {
  await tg(ctx.token, 'sendMessage', {
    chat_id: chatId,
    text,
    reply_markup: { force_reply: true, input_field_placeholder: placeholder },
  });
}

// ---- Menu and info --------------------------------------------------------

async function sendMenu(ctx: BotContext, chatId: number, firstName?: string) {
  await tg(ctx.token, 'sendMessage', {
    chat_id: chatId,
    text:
      `Здравствуйте${firstName ? `, ${firstName}` : ''}! 👋\n` +
      'Это FABERLIC — кислородная косметика, парфюмерия, здоровье и товары для дома.\n\n' +
      'Здесь можно:\n' +
      '🛍 посмотреть каталог и купить товары\n' +
      '📅 записаться в офис на бесплатную консультацию\n' +
      '🎁 зарегистрироваться в компании со скидкой до 26%\n' +
      '💬 задать любой вопрос консультанту\n\n' +
      'Выберите кнопку в меню ниже 👇',
    reply_markup: MAIN_KEYBOARD,
  });
}

async function sendPayment(ctx: BotContext, chatId: number) {
  const caption =
    '💳 Оплата через MBank\n\n' +
    'Отсканируйте QR в приложении MBank или любого банка с ELQR. ' +
    'С телефона: сохраните это фото и выберите его в приложении банка.\n\n' +
    `Или переведите по номеру: ${PHONE}\n\n` +
    'После оплаты пришлите сюда скриншот чека.';
  const photo = await tg(ctx.token, 'sendPhoto', {
    chat_id: chatId,
    photo: `${ctx.siteUrl}/payment/mbank-qr.png`,
    caption,
  });
  if (!photo.ok) await tg(ctx.token, 'sendMessage', { chat_id: chatId, text: caption });
}

async function sendContacts(ctx: BotContext, chatId: number) {
  await tg(ctx.token, 'sendMessage', {
    chat_id: chatId,
    text:
      '📍 FABERLIC — персональный консультант\n\n' +
      `Офис: ${OFFICE_ADDRESS}\n` +
      `Приём: пн–сб, ${FIRST_SLOT}:00–${LAST_SLOT + 1}:00 (по записи)\n` +
      `WhatsApp / телефон: ${PHONE}\n\n` +
      'Или напишите вопрос прямо здесь.',
    reply_markup: {
      inline_keyboard: [
        [{ text: '📅 Записаться в офис', callback_data: 'bk' }],
        [{ text: '🗺 Офис на карте', url: OFFICE_MAP_URL }],
        [
          { text: '💬 WhatsApp', url: WHATSAPP_URL },
          { text: '📷 Instagram', url: INSTAGRAM_URL },
        ],
        [{ text: '🌐 Сайт', url: ctx.siteUrl }],
      ],
    },
  });
}

// ---- Catalog and ordering -------------------------------------------------

function categoryKeyboard(ctx: BotContext) {
  const counts = new Map<string, number>();
  for (const p of ctx.products) {
    if (p.inStock) counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
  }
  const rows: any[] = [...counts.entries()].map(([cat, n]) => [
    { text: `${CATEGORY_LABELS[cat] ?? cat} (${n})`, callback_data: `cat:${cat}` },
  ]);
  rows.push([{ text: '🌐 Весь каталог на сайте', url: `${ctx.siteUrl}/#catalog` }]);
  return rows;
}

async function sendCategories(ctx: BotContext, chatId: number, messageId?: number) {
  await showStep(ctx, chatId, messageId, '🛍 <b>Каталог FABERLIC</b>\nВыберите категорию:', categoryKeyboard(ctx));
}

async function sendCategoryProducts(ctx: BotContext, chatId: number, messageId: number | undefined, category: string) {
  const items = ctx.products.filter((p) => p.inStock && p.category === category).slice(0, 20);
  const title = CATEGORY_LABELS[category] ?? category;
  const lines = items.map(
    (p, i) =>
      `${i + 1}. ${escapeHtml(p.name)}${p.volume ? `, ${escapeHtml(p.volume)}` : ''}\n` +
      `    арт. ${escapeHtml(p.article)} — <b>${formatPrice(p.price)}</b>`
  );
  const keyboard: any[] = items.map((p, i) => [
    { text: `🛒 ${i + 1}. ${p.name.slice(0, 40)} — ${formatPrice(p.price)}`, callback_data: `buy:${p.id}`.slice(0, 64) },
  ]);
  keyboard.push([{ text: '⬅️ Все категории', callback_data: 'cats' }]);
  await showStep(
    ctx,
    chatId,
    messageId,
    items.length
      ? `<b>${escapeHtml(title)}</b>\n\n${lines.join('\n\n')}\n\nНажмите на товар, чтобы заказать 👇`
      : 'В этой категории сейчас нет товаров в наличии.',
    keyboard
  );
}

async function startOrder(ctx: BotContext, chatId: number, productId: string) {
  const p = ctx.products.find((x) => x.id === productId);
  if (!p) {
    await tg(ctx.token, 'sendMessage', { chat_id: chatId, text: 'Товар не найден. Откройте каталог ещё раз.' });
    return;
  }
  await askReply(
    ctx,
    chatId,
    `${PROMPT.order}: ${p.name}${p.volume ? `, ${p.volume}` : ''}\n` +
      `арт. ${p.article} — ${formatPrice(p.price)}\n\n` +
      'Напишите ответом на это сообщение:\n' +
      '• количество\n• имя и телефон\n• адрес доставки или «заберу в офисе»',
    '2 шт, Айгуль, 0555 123 456, заберу в офисе'
  );
}

async function finishOrder(ctx: BotContext, message: any, prompt: string) {
  const product = prompt.split('\n')[0].replace(`${PROMPT.order}: `, '');
  const priceLine = prompt.split('\n')[1] ?? '';
  const ok = await toAdmin(
    ctx,
    `🛒 Новый заказ из Telegram\n${clientHeader(message)}\n\nТовар: ${product}\n${priceLine}\n\nДанные клиента:\n${message.text}`
  );
  await tg(ctx.token, 'sendMessage', {
    chat_id: message.chat.id,
    text: ok
      ? '✅ Заказ принят! Консультант свяжется с вами для подтверждения.\n\nОплатить можно по QR MBank — нажмите кнопку ниже.'
      : `Не удалось передать заказ. Напишите, пожалуйста, в WhatsApp: ${PHONE}`,
    reply_markup: {
      inline_keyboard: [
        [{ text: '💳 Оплатить по QR', callback_data: 'pay' }],
        [{ text: '🛍 Продолжить покупки', callback_data: 'cats' }],
      ],
    },
  });
}

// ---- Registration ---------------------------------------------------------

async function sendRegister(ctx: BotContext, chatId: number) {
  await tg(ctx.token, 'sendMessage', {
    chat_id: chatId,
    text:
      '🎁 Бесплатная регистрация в FABERLIC\n\n' +
      '• скидка от 20% до 26% на всю продукцию\n' +
      '• подарки по Стартовой программе\n' +
      '• возможность дохода и карьеры с Faberlic\n' +
      '• обучение и поддержка наставника\n\n' +
      'Регистрация бесплатная и ни к чему не обязывает.',
    reply_markup: {
      inline_keyboard: [
        [{ text: '✍️ Зарегистрироваться', callback_data: 'reg' }],
        [{ text: '📅 Записаться в офис для регистрации', callback_data: 'bk:reg' }],
      ],
    },
  });
}

async function startRegister(ctx: BotContext, chatId: number) {
  await askReply(
    ctx,
    chatId,
    `${PROMPT.register}\n\nНапишите ответом на это сообщение:\n• имя и фамилию\n• телефон\n• город`,
    'Айгуль Асанова, 0555 123 456, Бишкек'
  );
}

async function finishRegister(ctx: BotContext, message: any) {
  const ok = await toAdmin(ctx, `🎁 Заявка на регистрацию (Telegram)\n${clientHeader(message)}\n\n${message.text}`);
  await tg(ctx.token, 'sendMessage', {
    chat_id: message.chat.id,
    text: ok
      ? '✅ Заявка принята! Консультант свяжется с вами и поможет завершить регистрацию. Добро пожаловать в FABERLIC! 🎉'
      : `Не удалось отправить заявку. Напишите, пожалуйста, в WhatsApp: ${PHONE}`,
    reply_markup: MAIN_KEYBOARD,
  });
}

// ---- Office booking -------------------------------------------------------

function bishkekNow(): Date {
  // A Date whose UTC fields show the current Bishkek wall-clock time.
  return new Date(Date.now() + TZ_OFFSET_HOURS * 3600 * 1000);
}

const WEEKDAYS = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

function dayLabel(ymd: string): string {
  const d = new Date(Date.UTC(+ymd.slice(0, 4), +ymd.slice(4, 6) - 1, +ymd.slice(6, 8)));
  return `${WEEKDAYS[d.getUTCDay()]}, ${ymd.slice(6, 8)}.${ymd.slice(4, 6)}`;
}

function availableHours(ymd: string): number[] {
  const now = bishkekNow();
  const today = now.toISOString().slice(0, 10).replace(/-/g, '');
  const hours: number[] = [];
  for (let h = FIRST_SLOT; h <= LAST_SLOT; h++) {
    if (ymd === today && h <= now.getUTCHours()) continue;
    hours.push(h);
  }
  return hours;
}

function availableDays(): string[] {
  const now = bishkekNow();
  const days: string[] = [];
  for (let i = 0; i < BOOKING_DAYS_AHEAD + 2 && days.length < BOOKING_DAYS_AHEAD; i++) {
    const d = new Date(now.getTime() + i * 86400 * 1000);
    if (!OFFICE_DAYS.includes(d.getUTCDay())) continue;
    const ymd = d.toISOString().slice(0, 10).replace(/-/g, '');
    if (availableHours(ymd).length) days.push(ymd);
  }
  return days;
}

async function bookingStep(ctx: BotContext, chatId: number, messageId: number | undefined, data: string) {
  const [, purpose, ymd, hour] = data.split(':');
  if (!purpose || !BOOKING_PURPOSES[purpose]) {
    const keyboard = Object.entries(BOOKING_PURPOSES).map(([key, label]) => [
      { text: label, callback_data: `bk:${key}` },
    ]);
    await showStep(ctx, chatId, messageId, `📅 <b>Запись в офис</b>\n${OFFICE_ADDRESS}\n\nЦель визита:`, keyboard);
    return;
  }
  const purposeLabel = BOOKING_PURPOSES[purpose];
  if (!ymd) {
    const days = availableDays();
    const keyboard: any[] = [];
    for (let i = 0; i < days.length; i += 2) {
      keyboard.push(days.slice(i, i + 2).map((d) => ({ text: dayLabel(d), callback_data: `bk:${purpose}:${d}` })));
    }
    keyboard.push([{ text: '⬅️ Назад', callback_data: 'bk' }]);
    await showStep(ctx, chatId, messageId, `📅 <b>${purposeLabel}</b>\n\nВыберите день:`, keyboard);
    return;
  }
  if (!hour) {
    const hours = availableHours(ymd);
    const keyboard: any[] = [];
    for (let i = 0; i < hours.length; i += 4) {
      keyboard.push(
        hours.slice(i, i + 4).map((h) => ({ text: `${h}:00`, callback_data: `bk:${purpose}:${ymd}:${h}` }))
      );
    }
    keyboard.push([{ text: '⬅️ Другой день', callback_data: `bk:${purpose}` }]);
    await showStep(ctx, chatId, messageId, `📅 <b>${purposeLabel}</b>, ${dayLabel(ymd)}\n\nВыберите время:`, keyboard);
    return;
  }
  const when = `${dayLabel(ymd)} в ${hour}:00`;
  await showStep(ctx, chatId, messageId, `📅 <b>${purposeLabel}</b>\n${when}`, []);
  await askReply(
    ctx,
    chatId,
    `${PROMPT.booking}\nЦель: ${purposeLabel}\nКогда: ${when}\nАдрес: ${OFFICE_ADDRESS}\n\n` +
      'Чтобы подтвердить запись, напишите ответом на это сообщение ваше имя и телефон.',
    'Айгуль, 0555 123 456'
  );
}

async function finishBooking(ctx: BotContext, message: any, prompt: string) {
  const purpose = prompt.match(/Цель: (.+)/)?.[1] ?? '—';
  const when = prompt.match(/Когда: (.+)/)?.[1] ?? '—';
  const ok = await toAdmin(
    ctx,
    `📅 Новая запись в офис\n${clientHeader(message)}\n\nЦель: ${purpose}\nКогда: ${when}\n\nКонтакты клиента:\n${message.text}`
  );
  await tg(ctx.token, 'sendMessage', {
    chat_id: message.chat.id,
    text: ok
      ? `✅ Вы записаны!\n\n${purpose}\n🕐 ${when}\n📍 ${OFFICE_ADDRESS}\n\nКонсультант подтвердит запись. Если планы изменятся — напишите сюда. Ждём вас! 🌸`
      : `Не удалось отправить запись. Напишите, пожалуйста, в WhatsApp: ${PHONE}`,
    reply_markup: { inline_keyboard: [[{ text: '🗺 Офис на карте', url: OFFICE_MAP_URL }]] },
  });
}

// ---- Free-form messages ---------------------------------------------------

async function relayToAdmin(ctx: BotContext, message: any) {
  const chatId = message.chat.id;
  const header = `💬 ${clientHeader(message)}`;
  let relayed: { ok: boolean };
  if (!ctx.adminChatId) {
    relayed = { ok: false };
  } else if (typeof message.text === 'string') {
    relayed = await tg(ctx.token, 'sendMessage', {
      chat_id: ctx.adminChatId,
      text: `${header}\n\n${message.text.slice(0, 3500)}${REPLY_HINT}`,
    });
  } else if (message.photo || message.document || message.video || message.voice || message.audio) {
    relayed = await tg(ctx.token, 'copyMessage', {
      chat_id: ctx.adminChatId,
      from_chat_id: chatId,
      message_id: message.message_id,
      caption: `${header}${message.caption ? `\n\n${String(message.caption).slice(0, 700)}` : ''}${REPLY_HINT}`,
    });
  } else {
    // Contacts, locations, stickers: no caption possible, send the header first.
    relayed = await tg(ctx.token, 'sendMessage', { chat_id: ctx.adminChatId, text: `${header}\n\nприслал(а):${REPLY_HINT}` });
    if (relayed.ok) {
      await tg(ctx.token, 'copyMessage', { chat_id: ctx.adminChatId, from_chat_id: chatId, message_id: message.message_id });
    }
  }
  await tg(ctx.token, 'sendMessage', {
    chat_id: chatId,
    text: relayed.ok
      ? 'Спасибо! Сообщение передано консультанту, ответ придёт сюда. 🙌'
      : `Спасибо за сообщение! Для быстрого ответа напишите в WhatsApp: ${PHONE}`,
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
        '👩‍💼 Вы администратор бота FABERLIC.\n\n' +
        'Сюда приходят: вопросы клиентов, заказы, заявки на регистрацию, записи в офис и заказы с сайта.\n\n' +
        'Чтобы ответить клиенту, нажмите «Ответить» (Reply) на его сообщение с пометкой #client и напишите ответ — бот перешлёт его клиенту.',
    });
    return;
  }
  const clientChatId = Number(match[1]);
  const sent =
    typeof message.text === 'string'
      ? await tg(ctx.token, 'sendMessage', { chat_id: clientChatId, text: `👩‍💼 Консультант FABERLIC:\n\n${message.text}` })
      : await tg(ctx.token, 'copyMessage', { chat_id: clientChatId, from_chat_id: message.chat.id, message_id: message.message_id });
  await tg(ctx.token, 'sendMessage', {
    chat_id: message.chat.id,
    reply_to_message_id: message.message_id,
    text: sent.ok ? '✅ Отправлено клиенту' : `⚠️ Не доставлено: ${sent.description ?? 'ошибка Telegram'}`,
  });
}

// ---- Entry point ----------------------------------------------------------

export async function handleTelegramUpdate(ctx: BotContext, update: any): Promise<void> {
  const callback = update?.callback_query;
  if (callback) {
    const chatId = callback.message?.chat?.id;
    const messageId = callback.message?.message_id;
    await tg(ctx.token, 'answerCallbackQuery', { callback_query_id: callback.id });
    if (!chatId) return;
    const data = String(callback.data ?? '');
    // Edit the step message in place, but never a confirmation (✅...) message.
    const msgText = String(callback.message?.text ?? '');
    const editable = msgText.startsWith('✅') ? undefined : messageId;
    if (data === 'cats') return sendCategories(ctx, chatId, editable);
    if (data.startsWith('cat:')) return sendCategoryProducts(ctx, chatId, editable, data.slice(4));
    if (data.startsWith('buy:')) return startOrder(ctx, chatId, data.slice(4));
    if (data === 'reg') return startRegister(ctx, chatId);
    if (data === 'pay') return sendPayment(ctx, chatId);
    if (data === 'bk' || data.startsWith('bk:')) {
      return bookingStep(ctx, chatId, msgText.startsWith('📅') ? messageId : undefined, data);
    }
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

  // Answer to one of the bot's ForceReply prompts.
  const prompt = message.reply_to_message?.from?.is_bot ? String(message.reply_to_message.text ?? '') : '';
  if (text && !command && prompt) {
    if (prompt.startsWith(PROMPT.order)) return finishOrder(ctx, message, prompt);
    if (prompt.startsWith(PROMPT.register)) return finishRegister(ctx, message);
    if (prompt.startsWith(PROMPT.booking)) return finishBooking(ctx, message, prompt);
  }

  if (command === '/start' || command === '/menu') return sendMenu(ctx, chatId, message.from?.first_name);
  if (command === '/catalog' || text === BTN.catalog) return sendCategories(ctx, chatId);
  if (command === '/book' || text === BTN.book) return bookingStep(ctx, chatId, undefined, 'bk');
  if (command === '/register' || text === BTN.register) return sendRegister(ctx, chatId);
  if (command === '/pay' || text === BTN.pay) return sendPayment(ctx, chatId);
  if (command === '/contact' || text === BTN.contacts) return sendContacts(ctx, chatId);
  if (text === BTN.ask) {
    await tg(ctx.token, 'sendMessage', {
      chat_id: chatId,
      text: 'Напишите ваш вопрос одним сообщением — консультант ответит здесь. Можно прислать фото или скриншот чека.',
    });
    return;
  }
  if (command) return sendMenu(ctx, chatId, message.from?.first_name);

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
    });
    if (!set.ok) {
      console.error('setWebhook failed', set.description);
      webhookChecked = false;
      return;
    }
    await tg(token, 'setMyCommands', { commands: BOT_COMMANDS });
    await tg(token, 'setMyDescription', {
      description:
        'FABERLIC с Зайной: каталог и покупка товаров, запись в офис на бесплатную консультацию, регистрация со скидкой до 26%.',
    });
    await tg(token, 'setMyShortDescription', {
      short_description: 'Каталог FABERLIC, запись в офис, регистрация со скидкой до 26%.',
    });
  } catch (err) {
    webhookChecked = false;
    console.error('ensureWebhook failed', err instanceof Error ? err.message : err);
  }
}
