# ElizaBeth.Api

ASP.NET Core 8 + PostgreSQL. Магазин мерча, избранное, заказы, анкеты плейтеста, JWT-авторизация.

## Локальный запуск

1. Скопировать `ElizaBeth.Api/appsettings.Local.example.json` → `ElizaBeth.Api/appsettings.Local.json` (файл в .gitignore) и вписать:
   - `ConnectionStrings:Default` — строка подключения к своей базе;
   - `Jwt:Key` — случайная строка от 32 символов;
   - `Admin:Emails` — почты, которым после входа откроется конструктор анкет.
2. `dotnet run --project ElizaBeth.Api` — API на `http://localhost:5208`. Миграции и тестовые данные применяются сами при старте.
3. Фронтенд: `cd ../whitepace-landing && npm run dev` — Vite проксирует `/api` на `localhost:5208`.

Проверка: `GET http://localhost:5208/api/health` → `{"status":"ok"}`.

## База на сервере

```sql
CREATE USER elizabeth_app WITH PASSWORD '...';
CREATE DATABASE elizabeth OWNER elizabeth_app;
```

## Деплой

```bash
dotnet publish ElizaBeth.Api -c Release -o publish
cd ../whitepace-landing && npm ci && npm run build
```

- `server/publish/` → на VPS, например `/opt/elizabeth/api`, рядом положить `appsettings.Local.json` (или задать переменные окружения `ConnectionStrings__Default`, `Jwt__Key`, `Admin__Emails__0`).
- `whitepace-landing/dist/` → `/var/www/elizabeth`.

systemd (`/etc/systemd/system/elizabeth-api.service`):

```ini
[Unit]
Description=ElizaBeth API
After=network.target postgresql.service

[Service]
WorkingDirectory=/opt/elizabeth/api
ExecStart=/usr/bin/dotnet /opt/elizabeth/api/ElizaBeth.Api.dll
Environment=ASPNETCORE_URLS=http://127.0.0.1:5208
Environment=ASPNETCORE_ENVIRONMENT=Production
Restart=always
User=www-data

[Install]
WantedBy=multi-user.target
```

Caddy (`/etc/caddy/Caddyfile`):

```
example.com {
    handle /api/* {
        reverse_proxy 127.0.0.1:5208
    }
    handle {
        root * /var/www/elizabeth
        try_files {path} /index.html
        file_server
    }
}
```

`try_files ... /index.html` нужен, чтобы прямые ссылки вида `/products/3` открывались через React Router.
