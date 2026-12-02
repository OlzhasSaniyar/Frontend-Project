#!/usr/bin/env bash
set -euo pipefail

HOST="${DEPLOY_HOST:?set DEPLOY_HOST, e.g. DEPLOY_HOST=deploy@1.2.3.4}"
DOMAIN="${DEPLOY_DOMAIN:-}"
SCP_LIMIT="${DEPLOY_SCP_LIMIT:-3000}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PUBLISH="$ROOT/server/publish"
PKG="$ROOT/server/publish-pkg"

echo "== build api"
rm -rf "$PUBLISH"
dotnet publish "$ROOT/server/ElizaBeth.Api" -c Release -o "$PUBLISH" --nologo -v quiet

echo "== build web"
(cd "$ROOT/whitepace-landing" && npm run build --silent)

echo "== pack"
rm -rf "$PKG"
mkdir -p "$PKG"
tar -C "$PUBLISH" -czf "$PKG/api.tgz" .
tar -C "$ROOT/whitepace-landing/dist" -czf "$PKG/web.tgz" .

echo "== upload"
ssh "$HOST" 'mkdir -p ~/elizabeth'
scp -l "$SCP_LIMIT" -o ServerAliveInterval=10 -q "$PKG/api.tgz" "$PKG/web.tgz" "$HOST:elizabeth/"

echo "== install and restart"
ssh "$HOST" 'set -e
tar -C /opt/elizabeth/api -xzf ~/elizabeth/api.tgz
find /var/www/elizabeth -mindepth 1 -delete
tar -C /var/www/elizabeth -xzf ~/elizabeth/web.tgz
rm ~/elizabeth/api.tgz ~/elizabeth/web.tgz
sudo -n systemctl restart elizabeth-api
sleep 6
sudo -n systemctl is-active elizabeth-api
curl -fsS http://127.0.0.1:5208/api/health'
echo

if [ -n "$DOMAIN" ]; then
  curl -fsS "https://$DOMAIN/api/health" && echo
fi

echo "== done"
