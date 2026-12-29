<img src="icon.png" alt="Kulübe 27 logosu" width="150">

# Kulübe 27

2026-27 kadrolarıyla oynanan, internetsiz çalışan bir futbol menajerlik oyunu. Windows için tek dosya, kurulum gerektirmez.

![Kulüp ana sayfası](ekranlar/ana-sayfa.png)

## Tarayıcıda oynama

https://muba14.github.io/Kulube27/

Kurulum gerekmez. Kariyer, oynadığın tarayıcıda saklanır. Bilgisayar ekranına göre tasarlandı.

## Oyunu indirme

1. Sağdaki **Releases** bölümüne gir.
2. En üstteki sürümden **Kulube27.exe** dosyasını indir.
3. Çift tıkla.

Dosya imzasız olduğu için Windows ilk açılışta "Windows kişisel bilgisayarınızı korudu" uyarısı gösterebilir. "Ek bilgi" ve ardından "Yine de çalıştır" ile açılır.

## Ekranlar

![Canlı maç](ekranlar/mac.png)

| Kadro | Talimatlar |
| --- | --- |
| ![Kadro](ekranlar/kadro.png) | ![Talimatlar](ekranlar/talimatlar.png) |
| **Isı haritası ve analiz** | **Soyunma odası** |
| ![Isı haritası ve analiz](ekranlar/isi-haritasi.png) | ![Soyunma odası](ekranlar/soyunma-odasi.png) |
| **Basın toplantısı** | **Transfer pazarlığı** |
| ![Basın toplantısı](ekranlar/basin.png) | ![Transfer pazarlığı](ekranlar/pazarlik.png) |
| **Kulüp müzesi** | **Sezon öncesi kampı** |
| ![Kulüp müzesi](ekranlar/muze.png) | ![Sezon öncesi kampı](ekranlar/kamp.png) |
| **Oyuncu profili** | **Maç sonu stüdyosu** |
| ![Oyuncu profili](ekranlar/oyuncu-profili.png) | ![Maç sonu stüdyosu](ekranlar/studyo.png) |
| **Kupa kutlaması** | **Ödül gecesi** |
| ![Kupa kutlaması](ekranlar/kupa.png) | ![Ballon d'Or](ekranlar/ballon-dor.png) |

![Açılış ekranı](ekranlar/acilis.png)

## Neler var

- 10 ülke, 16 lig, güncel kadrolar ve internetten kadro güncelleme
- Canlı maç: hareketli oyuncular ya da noktalar, kapatılabilen saha, baskı grafiği, hava durumu
- Devre arası konuşması ve büyük maçlardan önce basın toplantısı
- 13 takım talimatı, ısı haritası, gol beklentisi ve lig sırası grafikleri
- Transferde taksit, takas, sonraki satıştan pay, serbest kalma bedeli ve son gün ekranı
- Sezon öncesi kampı ve hazırlık maçları
- Altyapı, arada bir çıkan büyük yetenekler, tesis, sponsor ve bütçe
- Avrupa kupaları, milli takım, derbiler, yıllık ödül gecesi
- Kulüp müzesi: kupa sayıları, rekorlar, efsaneler, emekli edilen formalar
- Kulüp renklerinde çizgi karakterler, saç, ten ve sakal düzenleme
- Kadro düzenleyici ve forma tasarımı

## Kariyeri taşıma

Web, HTML ve `.exe` sürümleri kayıtlarını ayrı tutar. Geçiş yapmak için **Kayıtlı kariyerler** ekranından yedeğini indir, öbür sürümün açılış ekranındaki **Kayıt dosyası yükle** düğmesiyle aç. F11 tam ekranı açar ve kapatır.

## Bilgisayarda çalıştırma

```
npm ci
npm start
```

`npm run dist` komutu `cikti/Kulube27.exe` dosyasını üretir. GitHub'a her yüklemede aynı işi Actions yapar.

## Not

Kişisel kullanım içindir. Hiçbir kulüp, lig veya federasyonla bağlantısı yoktur. Armalar ve kupalar özgün çizimdir, yorumcular, gazeteciler ve başkanlar uydurmadır. Oyuncu karakterleri fotoğraf değil, örnek çizimlerdir. Kadro verisi [Brasfoot-Next](https://github.com/Brasfoot-Next/database) ve football-data.org kaynaklarından, oyuncu güçleri EA FC reytinglerinden derlenmiştir. Müzedeki geçmiş kupa sayılarının çoğu Wikipedia listelerinden alınmıştır (2026). Yazı tipleri Archivo ve Sofia Sans, SIL Open Font License ile dağıtılır.
