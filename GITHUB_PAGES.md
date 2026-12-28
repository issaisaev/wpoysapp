# WPOYS · подготовка GitHub Pages

Репозиторий владельца: `issaisaev/wpoysapp`. GitHub Pages уже настроен на собственный домен `wpoys.store` через workflow. Поэтому production-сборка должна использовать корень сайта без `NEXT_PUBLIC_BASE_PATH`.

## Сборка и публикация

1. `npm ci`, `npm run build`, `npm run check`.
2. Владелец проверяет GitHub → Settings → Pages: Source — GitHub Actions, Custom domain — `wpoys.store`, Enforce HTTPS — включено.
3. После согласования изменений и переноса их в `main` workflow `.github/workflows/pages.yml` публикует содержимое `out/`.
4. Убедиться, что DNS домена указывает на GitHub Pages и `https://wpoys.store/ru/` открывается. Проверить RU/EN, меню, товар, видео и переход в Telegram на iPhone и Android.
5. После проверки адреса указать `https://wpoys.store/ru/` в @BotFather как Main Mini App или Menu Button.

Для отдельного тестового адреса `username.github.io/wpoysapp/` проект можно пересобрать с `NEXT_PUBLIC_BASE_PATH=/wpoysapp`. Эта сборка не подходит для текущего домена в корне.

Сайт остаётся статическим экспортом Next.js: база данных и приём оплаты на сайте не используются, кнопка заказа ведёт в Telegram владельца.

## Перед публичной загрузкой

Владельцем подтверждены права на размещение предоставленных фото, логотипов и шрифта Benzin, а также цена 900 ₽, состав комплекта и адрес чата `https://t.me/kazenoyam` (сообщение Руслана 27 декабря 2026 года). Файлы `references/`, рабочие скриншоты, записи экрана, архивы оригиналов и локальные окружения в репозиторий не загружаются.
