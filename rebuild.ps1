Write-Host "正在恢复改动..."

docker compose cp server/routers.ts app:/app/server/routers.ts
docker compose cp server/db.ts app:/app/server/db.ts
docker compose cp server/crawler.ts app:/app/server/crawler.ts
docker compose cp server/minioSync.ts app:/app/server/minioSync.ts
docker compose cp drizzle/schema.ts app:/app/drizzle/schema.ts
docker compose cp client/src/index.css app:/app/client/src/index.css
docker compose cp client/src/lib/countryZh.ts app:/app/client/src/lib/countryZh.ts
docker compose cp client/src/pages/IntelPlatform.tsx app:/app/client/src/pages/IntelPlatform.tsx
docker compose cp client/src/pages/tabs/LiveTab.tsx app:/app/client/src/pages/tabs/LiveTab.tsx
docker compose cp client/src/pages/tabs/FeedTab.tsx app:/app/client/src/pages/tabs/FeedTab.tsx
docker compose cp client/src/pages/tabs/FacilitiesTab.tsx app:/app/client/src/pages/tabs/FacilitiesTab.tsx
docker compose cp client/src/pages/tabs/SourcesTab.tsx app:/app/client/src/pages/tabs/SourcesTab.tsx
docker compose cp client/src/pages/tabs/ExploreTab.tsx app:/app/client/src/pages/tabs/ExploreTab.tsx
docker compose cp client/src/pages/tabs/DataTab.tsx app:/app/client/src/pages/tabs/DataTab.tsx
docker compose cp client/src/pages/tabs/VerifyTab.tsx app:/app/client/src/pages/tabs/VerifyTab.tsx
docker compose cp client/src/pages/tabs/NarrativesTab.tsx app:/app/client/src/pages/tabs/NarrativesTab.tsx
docker compose cp client/src/pages/tabs/CompareTab.tsx app:/app/client/src/pages/tabs/CompareTab.tsx
docker compose cp client/src/pages/tabs/FetchingMonitor.tsx app:/app/client/src/pages/tabs/FetchingMonitor.tsx
docker compose cp client/src/components/LiveTicker.tsx app:/app/client/src/components/LiveTicker.tsx
docker compose cp client/src/components/CountryIntelPanel.tsx app:/app/client/src/components/CountryIntelPanel.tsx
docker compose cp client/src/components/DisclaimerModal.tsx app:/app/client/src/components/DisclaimerModal.tsx
docker compose cp client/src/components/GlobeRegionSelector.tsx app:/app/client/src/components/GlobeRegionSelector.tsx

Write-Host "构建前端..."
docker compose exec app pnpm exec vite build

Write-Host "构建后端..."
docker compose exec app pnpm exec esbuild ./server/_core/index.ts --platform=node --packages=external --bundle --format=esm --outdir=dist --alias:@shared=./shared --alias:@=./client/src

docker compose restart app
Write-Host "恢复完成"
