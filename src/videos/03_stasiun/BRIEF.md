# Brief video 03 · Stasiun Antah Berantah
Diaudit terhadap 19 aspek + aspek tambahan + VARIASI (lihat `library/VARIATION_LOG.md`). Status: BARU = dirancang baru untuk video ini, KIT = dipakai dari kit, DIBANGUN = ditulis kode baru.

| # | Aspek | Keputusan | Status vs video sebelumnya |
|---|---|---|---|
| 1 | Resolusi | 1080×1920, 9:16, 30 fps (komposisi `Video`) | tetap |
| 2 | Gerak kamera | bergerak ≥ 80%, push-in dominan | tetap |
| 3 | Pola kamera | hook EWS crane turun; sisipan kartu informasi; top-down 2.000 ember; crane/orbit penutup | BARU: top-down dan orbit papan, bukan lagi macro rel |
| 4 | Suara | narator Indonesia, −14 LUFS, puncak ≤ −1 dB; SFX uap, ember, angin; musik gurun tipis | suara asli belum ada (timeline masih estimasi) |
| 5 | Caption | putih 1–3 kata di y 70%; kata kunci AQUA (#4ff0e6) | BARU: aksen aqua (video lain kuning/putih) |
| 6 | Warna | `flat` (gurun pucat, langit tosca, bayangan ungu) + `amber` | BARU: dua look baru, bukan canyon oranye/biru |
| 7–8 | Karakter + kostum | surveyor (helm safari, rompi zaitun), baron (Stetson, jas merah, rambut putih), mandor (bandana polkadot, janggut hitam, kantung overall), masinis (topi biru, kacamata), pelari (ikat kepala) | BARU: 5 karakter + 3 topi + janggut; tidak ada yang dari demo rel |
| 9 | Aksi | hammer, point, bounce, present, slump, wave, shrug, tiredWalk, cheer | KIT |
| 10 | Latar | gurun datar + depot kayu kecil + mesa jauh | DIBANGUN (depot, sumur, menara air, rumah kota) |
| 11 | Efek | uap mendesis, asap, debu, tumbleweed | DIBANGUN (uap, gerbong) |
| 12 | Ekspresi | baron: tawa → kaget → sedih; surveyor tenang; mandor smirk | KIT |
| 13 | Karakter tambahan | pelari untuk gag maraton | BARU |
| 14 | Adegan per shot | 21 shot, lihat SCRIPT.md | — |
| 15 | Properti | papan nama (blank → nama → harga), ember biru, sekop, kadal, topi, uang | DIBANGUN |
| 16 | Komposisi | wajah di atas area caption; gates framing PASS | — |
| 17 | HD tanpa blur | SHARP aktif | tetap |
| 18 | Ritme | sedang: rata-rata 2,7 s/shot | — |
| 19 | Grafik HD | kartu kertas-biru (peta, tangki, penampang), slip gaji, dial, papan; tekstur 2× | BARU: gaya grafik cetak biru |
| 20 | Variasi | ≥ 3 elemen baru dibanding 02_rail_demo: cast, palet, latar, signature kamera, aksen caption, gaya grafik | dicatat di VARIATION_LOG |

Aspek tambahan tema ini: hidrologi sederhana (mata air), era kereta uap, mata uang dolar/sen, hitungan ember (2.000 × 25¢ = $500).
Belum ada: suara narasi; render video penuh; `analyze_video.py --qa` pada hasil render.
