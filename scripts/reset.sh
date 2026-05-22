#!/usr/bin/env bash
# Tear down all containers AND volumes — destructive, use with care!
set -euo pipefail

echo "WARNING: This will delete all database data and uploaded files."
read -r -p "Are you sure? Type 'yes' to continue: " confirm
[ "$confirm" = "yes" ] || { echo "Aborted."; exit 1; }

docker compose down -v --remove-orphans
echo "All containers and volumes removed."
