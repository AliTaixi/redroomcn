@echo off
cd /d C:\Users\36197\redroom
docker compose exec -T -e TOP_N=600 app pnpm exec tsx normalize-entities.ts >> normalize-log.txt 2>&1