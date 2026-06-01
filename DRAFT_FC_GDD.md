# ⚽ DRAFT FC — Game Design Document
**Versiyon 1.0 | Dünya Kupası 2026 — Grup Aşaması**

---

## İçindekiler
1. [Genel Bakış](#1-genel-bakış)
2. [Kart Sistemi](#2-kart-sistemi)
3. [Paket Sistemi](#3-paket-sistemi)
4. [Kadro Sistemi](#4-kadro-sistemi)
5. [Tahmin Sistemi](#5-tahmin-sistemi)
6. [Liderlik Tablosu](#6-liderlik-tablosu)
7. [Genişleme Planı](#7-genişleme-planı)
8. [Teknik Notlar](#8-teknik-notlar)

---

## 1. Genel Bakış

### Oyun Tanımı

DRAFT FC, gerçek Dünya Kupası maçlarına dayanan bir kart koleksiyonu ve tahmin oyunudur. Oyuncular her maç günü tahmin yaparak kart kazanır, bu kartlardan bir kadro kurar ve kadrodaki oyuncuların gerçek maç performanslarına göre puan toplar. Liderlik tablosunda diğer oyuncularla sıralama yarışı yapar.

### Temel Döngü

```
Maç Öncesi          →    Maç Sırası     →    Maç Sonrası
──────────────────        ─────────────        ─────────────────────
1. Tahmin Yap             Gerçek maç           5. Sonuçlar hesapla
2. Kadro Kur              oynanır              6. Kart paketi kazan
                                               7. Puan kazan
                                               8. Liderboard güncelle
```

### Kapsam — v1.0

| Alan | Detay |
|---|---|
| Platform | Web tabanlı (mobil uyumlu, responsive) |
| Turnuva | FIFA Dünya Kupası 2026 — Grup Aşaması (48 maç) |
| Erişim | Herkese açık; anonim oturum veya kayıt ile ilerleme kaydedilir |
| Genişleme | Eleme aşamaları turnuva devam ederken v1.1 olarak eklenir |

---

## 2. Kart Sistemi

### 2.1 Kart Tipleri

İki ana kart kategorisi bulunur: **Ülke Kartları** ve **Yıldız Oyuncu Kartları**.

#### Ülke Kartları (32 adet)

Her Dünya Kupası katılımcısı ülkeyi temsil eder. Kartlar ülkenin kadro gücünü, form durumunu ve tarihsel performansını yansıtır.

| İstatistik | Değer Aralığı | Açıklama |
|---|---|---|
| Atak Gücü | 1 – 100 | Ortalama gol beklentisi (xG) baz alınır |
| Savunma Gücü | 1 – 100 | Gol yeme ortalaması ters çevrilerek hesaplanır |
| Orta Saha Kontrolü | 1 – 100 | Top kontrolü ve pas başarı oranı |
| Form | 1 – 10 | Son 5 maçtaki performans ortalaması |
| Tarihsel Başarı | 1 – 5 | Kupa geçmişi (şampiyonluk, final sayısı) |

#### Yıldız Oyuncu Kartları

Dünya Kupası kadrosundaki gerçek oyuncuları temsil eder. Ülke kartlarından bağımsız olarak kadroyu güçlendirir.

| İstatistik | Değer Aralığı | Açıklama |
|---|---|---|
| Hız | 1 – 100 | Sprint ve çevre kapama hızı |
| Finisaj | 1 – 100 | Gol atma etkinliği |
| Pas | 1 – 100 | Yaratıcı pas ve asist yeteneği |
| Savunma | 1 – 100 | Top kesme ve müdahale başarısı |
| Genel Puan | 1 – 99 | Yukarıdakilerin ağırlıklı ortalaması |

---

### 2.2 Nadirlik Seviyeleri

Her kart dört nadirlik seviyesinden birine aittir. Nadirlik; kartın istatistik tavanını, özel güçlerini ve paketten çıkma olasılığını belirler.

| Seviye | İsim | Renk | Çıkma Şansı | Özellik |
|---|---|---|---|---|
| ⬜ N1 | Standart | Gri / Beyaz | 60% | Temel istatistikler |
| 🟦 N2 | Gelişmiş | Mavi | 25% | +10 istatistik bonusu |
| 🟨 N3 | Elit | Altın | 12% | +25 istatistik + 1 özel güç |
| 🟥 N4 | Efsane | Kırmızı / Parlak | 3% | +40 istatistik + 2 özel güç + puan çarpanı |

> **Not:** Yukarıdaki çıkma şansları standart paket içindir. Paket tipine göre oranlar değişir (bkz. Bölüm 3.3).

#### Özel Güçler (N3 ve N4 kartları)

- **Gol Makinesi** — Bu oyuncu gol atarsa +5 bonus puan
- **Temiz Kale Ustası** — Kaleci kartına özel; temiz kale +8 bonus
- **Kilit Pas** — Asist başına +4 bonus puan
- **Turnuva Formu** — Grup aşamasının son haftasında tüm puanlar x1.5

---

## 3. Paket Sistemi

### 3.1 Hoşgeldin Paketi (Turnuva Başı)

İlk maçlar başlamadan önce sisteme giriş yapan her oyuncuya otomatik olarak **bir kez** Hoşgeldin Paketi verilir. Bu paket oyuncunun ilk kadrosunu kurabilmesi için yeterli kart içerir.

> **Hoşgeldin Paketi İçeriği (1 kez, ücretsiz)**
> - 5 adet Ülke Kartı — rastgele, N1–N2 nadirlik aralığında
> - 3 adet Yıldız Oyuncu Kartı — rastgele, N1 garanti / N2 ihtimalli
> - 1 adet Joker Kart — puan çarpanı veya ekstra tahmin hakkı
>
> Hoşgeldin paketi nadirlik algoritması standart paketten farklıdır: N3 ve N4 kartlar çıkmaz.

---

### 3.2 Maç Ödül Paketleri

Her maçtan sonra tahmin doğruluğuna göre kart paketleri kazanılır.

| Paket Tipi | Kart Sayısı | Kazanma Koşulu |
|---|---|---|
| Bronz Paket | 2 kart | Kazanan tahmini doğru |
| Gümüş Paket | 3 kart | Kazanan + skor doğru |
| Altın Paket | 4 kart | Kazanan + skor + ilk gol atan doğru |
| Efsane Paket | 5 kart + N4 garantisi | Günün tüm maçlarını tam doğru tahmin |

---

### 3.3 Nadirlik Çekiliş Algoritması

Her paket açıldığında her kart için bağımsız bir çekiliş yapılır.

| Paket Tipi | N1 Standart | N2 Gelişmiş | N3 Elit | N4 Efsane |
|---|---|---|---|---|
| Hoşgeldin Paketi | 55% | 45% | — | — |
| Bronz Paket | 70% | 25% | 5% | — |
| Gümüş Paket | 55% | 30% | 13% | 2% |
| Altın Paket | 40% | 35% | 20% | 5% |
| Efsane Paket | 20% | 35% | 30% | 15% + 1 garantili |

---

### 3.4 Pity Sistemi (Koruyucu Mekanik)

- Art arda **10 paket** açılır ve hiç N3 veya üstü kart çıkmazsa → 11. paketteki ilk kartta **N3 garantisi** devreye girer.
- Art arda **25 pakette** N4 çıkmazsa → 26. pakette **N4 garantisi** verilir.
- Bu sayaçlar turnuva boyunca korunur; haftalık sıfırlanmaz.

---

## 4. Kadro Sistemi

### 4.1 Kadro Yapısı

Her oyuncu elindeki kartlardan bir **11 kişilik ilk 11** oluşturur. Kadro her maç günü güncellenebilir; maç başladıktan sonra değişiklik yapılamaz.

**Zorunlu Yapı:**
- 1 Kaleci (GK kartı zorunlu)
- 2–5 Defans oyuncusu
- 2–5 Orta saha oyuncusu
- 1–3 Forvet / Kanat oyuncusu
- Formasyon seçimi serbesttir (4-4-2, 4-3-3, 3-5-2 vb.)
- Aynı ülkeden en fazla **4 kart** kullanılabilir (çeşitlilik kuralı)

---

### 4.2 Kadro Puanlaması

Kadrodaki her oyuncunun gerçek Dünya Kupası istatistikleri puana dönüştürülür.

| Performans Olayı | Temel Puan | Notlar |
|---|---|---|
| Gol | +8 | Tüm pozisyonlar |
| Asist | +5 | Tüm pozisyonlar |
| Temiz Kale (Kaleci) | +6 | Yalnızca kaleci kartları |
| Temiz Kale (Defans) | +3 | Defans oyuncusu kartları |
| Penaltı Kurtarışı | +10 | Yalnızca kaleci kartları |
| Sarı Kart | -1 | Ceza puanı |
| Kırmızı Kart | -3 | Ceza puanı |
| Maça Çıkma (İlk 11) | +2 | Oyuncu ilk 11'de oynamışsa |
| Oyuna Girme (Yedek) | +1 | Yedek olarak sahaya çıkılmışsa |

---

### 4.3 Nadirlik Puan Çarpanları

| Nadirlik | Çarpan | Örnek (Gol) |
|---|---|---|
| N1 — Standart | x1.0 | 8 puan |
| N2 — Gelişmiş | x1.25 | 10 puan |
| N3 — Elit | x1.5 | 12 puan |
| N4 — Efsane | x2.0 | 16 puan |

---

## 5. Tahmin Sistemi

### 5.1 Tahmin Türleri

Her maç için üç bağımsız tahmin yapılabilir. Tahminler maç başlamadan en az **5 dakika öncesine** kadar girilebilir veya değiştirilebilir.

| Tahmin | Doğru Puan | Yanlış | Detay |
|---|---|---|---|
| Kazanan Takım | +5 | 0 | Ev sahibi / Deplasman / Beraberlik |
| Skor Tahmini | +10 | 0 | Tam skor (örn. 2-1) |
| İlk Gol Atan Ülke | +7 | 0 | Hangi takımın ilk golü atacağı |

> **Kombine Bonus:** Bir maçta 3 tahminin tamamı doğruysa **+5 ek bonus** kazanılır ve kazanılan kart paketi bir üst seviyeye yükselir (Bronz → Gümüş, Gümüş → Altın vb.).

---

### 5.2 Tahmin — Kart Paketi Bağlantısı

| Tahmin Sonucu | Tahmin Puanı | Kart Paketi Ödülü |
|---|---|---|
| Yalnızca kazanan doğru | +5 | Bronz Paket (2 kart) |
| Kazanan + skor doğru | +15 | Gümüş Paket (3 kart) |
| Tüm 3 tahmin doğru | +22 + 5 kombine | Altın Paket (4 kart) |
| Günün tüm maçları tam | Değişken + bonus | Efsane Paket (5 kart + N4) |

---

## 6. Liderlik Tablosu

### 6.1 Puan Kategorileri

```
Toplam Puan  =  Tahmin Puanları  +  Kadro Performans Puanları
```

- **Tahmin Puanları** — Kazanan, skor ve ilk gol tahmini doğruluğundan gelir
- **Kadro Puanları** — Kurulu 11'deki oyuncuların gerçek istatistiklerinden gelir

---

### 6.2 Sıralama Görünümleri

| Görünüm | Açıklama |
|---|---|
| Genel Sıralama | Tüm oyuncular, toplam puana göre |
| Tahmin Sıralaması | Yalnızca tahmin puanlarına göre |
| Kadro Sıralaması | Yalnızca kadro performans puanlarına göre |
| Haftalık Sıralama | Mevcut grup aşaması haftasına ait puanlar |
| Ülke Filtresi | Belirli bir ülke kadrosuna sahip oyuncular arasında |

---

### 6.3 Oyuncu Profili

Her oyuncunun profilinde yer alan bilgiler:

- Toplam puan ve genel sıra
- En yüksek puanlı kadro oyuncusu
- Tahmin doğruluk oranı (%)
- En değerli kart (nadirlik + istatistik bazında)
- Grup aşamasında kazanılan toplam paket sayısı ve dağılımı

---

## 7. Genişleme Planı

### v1.1 — Son 16 & Çeyrek Final
- **Playoff Formu kartı:** Eleme aşamasına giren oyuncular için güçlendirme kartı tipi
- **Anlık bildirim:** Maç başlamadan 30 dk önce tahmin hatırlatıcısı
- **Düello modu:** İki oyuncu kadrosunu direkt karşılaştırır, özel ödül verilir

### v1.2 — Yarı Final & Final
- **Turnuva şampiyonu tahmini:** Baştan yapılan şampiyon tahmini final gerçekleşince ödüllendirilir
- **Efsane Takım modu:** Tüm turnuvadan en iyi 11 seçme yarışması
- **Özel Final Paketi:** Yalnızca finalistlerin yıldız oyuncularını içerir

### Gelecek Sezonlar
- UEFA Şampiyonlar Ligi, EURO, Copa América entegrasyonu
- **Arkadaş ligi:** Özel sıralama grupları oluşturma
- **Kart takas sistemi:** Oyuncular arası kart değişimi (sınırlı, belirli kurallarla)
- **Sezonluk koleksiyon:** Her turnuva sonrası kartlar "sezon sınırlı" hale gelir

---

## 8. Teknik Notlar

### 8.1 Veri Kaynakları
- Gerçek maç istatistikleri: FIFA resmi API veya üçüncü taraf sağlayıcı (SportsData.io, API-Football vb.)
- Maç sonuçları maç bitiminden en geç **15 dakika** içinde sisteme işlenir
- Kadro puanları maç sonuçları işlendikten sonra otomatik güncellenir

### 8.2 Rastgelelik & Güvenlik
- Kart çekilişleri **sunucu tarafında** gerçekleştirilir; istemci tarafı manipülasyonu engellenir
- Pity sayaçları kullanıcı profiline bağlı veritabanında tutulur
- Her çekilişin seed değeri loglanır; şüpheli durumlarda inceleme yapılabilir

### 8.3 Öncelikli Geliştirme Sırası

1. Kullanıcı kayıt / anonim oturum sistemi
2. Kart veritabanı & nadirlik algoritması
3. Hoşgeldin paketi açılış ekranı
4. Tahmin girişi & maç kilitleme sistemi
5. Kadro kurma arayüzü
6. Puan hesaplama motoru (istatistik entegrasyonu)
7. Liderlik tablosu & profil sayfası

---

*DRAFT FC — v1.0 GDD | Dünya Kupası 2026*
