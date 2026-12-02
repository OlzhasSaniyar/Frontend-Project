#!/usr/bin/env bash
set -euo pipefail

DOMAIN="${1:?usage: sudo bash server-setup.sh <domain> <admin-email>}"
ADMIN_EMAIL="${2:?usage: sudo bash server-setup.sh <domain> <admin-email>}"
APP_USER="${SUDO_USER:-deploy}"

API_DIR=/opt/elizabeth/api
WEB_DIR=/var/www/elizabeth
UPLOADS_DIR=/var/lib/elizabeth/uploads
ENV_FILE=/etc/elizabeth/api.env
UNIT_FILE=/etc/systemd/system/elizabeth-api.service
SUDOERS_FILE=/etc/sudoers.d/elizabeth
CADDYFILE=/etc/caddy/Caddyfile

if [ "$(id -u)" -ne 0 ]; then
  echo "run with sudo" >&2
  exit 1
fi

echo "== aspnetcore runtime"
if ! command -v dotnet >/dev/null || ! dotnet --list-runtimes | grep -q "Microsoft.AspNetCore.App 8."; then
  apt-get update -q
  apt-get install -y -q aspnetcore-runtime-8.0
fi

echo "== directories"
install -d -o "$APP_USER" -g "$APP_USER" "$API_DIR" "$WEB_DIR" "$UPLOADS_DIR"
install -d -m 750 -o root -g "$APP_USER" /etc/elizabeth

echo "== database"
if [ ! -f "$ENV_FILE" ]; then
  DB_PASS="$(openssl rand -hex 24)"
  JWT_KEY="$(openssl rand -hex 32)"

  if sudo -u postgres psql -tAc "SELECT 1 FROM pg_roles WHERE rolname = 'elizabeth_app'" | grep -q 1; then
    sudo -u postgres psql -v ON_ERROR_STOP=1 -c "ALTER ROLE elizabeth_app WITH LOGIN PASSWORD '$DB_PASS';"
  else
    sudo -u postgres psql -v ON_ERROR_STOP=1 -c "CREATE ROLE elizabeth_app WITH LOGIN PASSWORD '$DB_PASS';"
  fi

  if ! sudo -u postgres psql -tAc "SELECT 1 FROM pg_database WHERE datname = 'elizabeth'" | grep -q 1; then
    sudo -u postgres psql -v ON_ERROR_STOP=1 -c "CREATE DATABASE elizabeth OWNER elizabeth_app;"
  fi

  cat > "$ENV_FILE" <<EOF
ASPNETCORE_ENVIRONMENT=Production
ASPNETCORE_URLS=http://127.0.0.1:5208
DOTNET_gcServer=0
ConnectionStrings__Default=Host=localhost;Port=5432;Database=elizabeth;Username=elizabeth_app;Password=$DB_PASS
Jwt__Key=$JWT_KEY
Admin__Emails__0=$ADMIN_EMAIL
Uploads__Path=$UPLOADS_DIR
EOF
  chown root:"$APP_USER" "$ENV_FILE"
  chmod 640 "$ENV_FILE"
else
  echo "$ENV_FILE already exists, secrets kept"
fi

echo "== systemd"
cat > "$UNIT_FILE" <<EOF
[Unit]
Description=ElizaBeth API
After=network.target postgresql.service

[Service]
WorkingDirectory=$API_DIR
ExecStart=/usr/bin/dotnet $API_DIR/ElizaBeth.Api.dll
EnvironmentFile=$ENV_FILE
User=$APP_USER
Restart=always
RestartSec=5
MemoryMax=350M

[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable elizabeth-api >/dev/null

echo "== sudoers (restart only)"
cat > "$SUDOERS_FILE.tmp" <<EOF
$APP_USER ALL=(root) NOPASSWD: /usr/bin/systemctl restart elizabeth-api, /usr/bin/systemctl is-active elizabeth-api
EOF
visudo -cf "$SUDOERS_FILE.tmp" >/dev/null
chmod 440 "$SUDOERS_FILE.tmp"
mv "$SUDOERS_FILE.tmp" "$SUDOERS_FILE"

echo "== caddy"
if ! grep -q "^$DOMAIN {" "$CADDYFILE"; then
  cp "$CADDYFILE" "$CADDYFILE.bak.$(date +%Y%m%d%H%M%S)"
  cat >> "$CADDYFILE" <<EOF

$DOMAIN {
	encode zstd gzip

	handle /api/* {
		reverse_proxy 127.0.0.1:5208
	}

	handle {
		root * $WEB_DIR
		@html path / /index.html
		header @html Cache-Control "no-cache"
		try_files {path} /index.html
		file_server
	}
}
EOF
  if ! caddy validate --config "$CADDYFILE" --adapter caddyfile >/dev/null 2>&1; then
    echo "Caddyfile invalid, restoring backup" >&2
    cp "$(ls -t "$CADDYFILE".bak.* | head -1)" "$CADDYFILE"
    exit 1
  fi
  systemctl reload caddy
else
  echo "$DOMAIN already in Caddyfile"
fi

if [ -f "$API_DIR/ElizaBeth.Api.dll" ]; then
  systemctl restart elizabeth-api
  sleep 3
  systemctl is-active elizabeth-api
fi

echo "== done: https://$DOMAIN"
