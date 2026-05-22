#!/usr/bin/env bash
# One-time setup script for the Ankar Contracts Docker environment
set -euo pipefail

echo "==> Checking prerequisites..."
command -v docker  >/dev/null 2>&1 || { echo "ERROR: docker not found"; exit 1; }
command -v docker compose >/dev/null 2>&1 || \
  docker-compose --version >/dev/null 2>&1 || { echo "ERROR: docker compose not found"; exit 1; }

echo "==> Creating .env from template..."
if [ ! -f .env ]; then
  cp .env.example .env
  # Generate a random secret key
  SECRET=$(openssl rand -hex 32 2>/dev/null || cat /dev/urandom | tr -dc 'a-f0-9' | head -c 64)
  sed -i "s/changeme-use-a-long-random-string/$SECRET/" .env
  echo "    .env created. Edit it to set your admin email/password and hostname."
else
  echo "    .env already exists — skipping."
fi

echo "==> Building Docker images..."
docker compose build

echo ""
echo "Setup complete!"
echo ""
echo "Next steps:"
echo "  1. Edit .env with your settings"
echo "  2. Run:  docker compose up -d"
echo "  3. Wait ~2 minutes for first-run initialisation"
echo "  4. Visit: http://localhost"
echo "  5. Log in with the admin credentials from .env"
