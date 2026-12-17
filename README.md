# Landing Builder

SPA-конструктор лендингов на React 19, Vite 8, TypeScript и Zustand. Позволяет создавать лендинги (курс, мероприятие, школа, группа курсов), редактировать блоки (обложка, форма заявки, пакеты цен), настраивать стили сайта, экспортировать/импортировать проект кодом и сохранять черновик в `Landing.Api`.

## Запуск

```powershell
npm install
npm run dev
```

Приложение откроется на `http://localhost:5173`. Проверить доступность API: `http://127.0.0.1:5180/openapi/v1.json`.

## Где изменить адрес бэкенда и токен

Адрес API и токен задаются вручную — в репозитории нет файла с зашитыми значениями

### 1. Адрес бэкенда

**Dev через Vite-прокси (по умолчанию).** Откройте `vite.config.ts` и измените `target` в `server.proxy['/api']`:

```ts
server: {
  proxy: {
    '/api': {
      target: 'http://127.0.0.1:5180', // <-- адрес вашего Landing.Api
      changeOrigin: true,
    },
  },
},
```

### 2. Токен
Если `VITE_API_TOKEN` не задан, в dev используется `local-a` — это значение по умолчанию задано в `src/api/client.ts`:

```ts
const API_TOKEN = import.meta.env.VITE_API_TOKEN ?? (import.meta.env.DEV ? 'local-a' : '');
```

## Текущий объём интеграции
- Подключено: `POST /api/landings` при создании лендинга.

