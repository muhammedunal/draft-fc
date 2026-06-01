# DRAFT FC

Dünya Kupası 2026 temalı kart koleksiyonu ve tahmin oyunu.

## Proje Durumu
- Prototip tamamlandı (draft-fc-app.html)
- Oyun mekanikleri GDD'de belgelenmiş (DRAFT_FC_GDD.md)

## Sıradaki Adım
Gerçek maç verisi için API entegrasyonu.
Tercih edilen API: API-Football (api-football.com) veya SportsData.io

## Stack Kararı
Next.js 15 (App Router)
├── TypeScript
├── Tailwind CSS          → mevcut stilleri taşımak kolay
├── API-Football          → maç verisi (ücretsiz plan 100 req/gün, yeterli)
├── Prisma + PostgreSQL   → kullanıcı, kadro, pity sayacı
└── Vercel                → deploy