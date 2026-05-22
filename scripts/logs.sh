#!/usr/bin/env bash
# Tail logs from all services (or pass a service name as arg)
SERVICE=${1:-}
docker compose logs -f --tail=100 $SERVICE
