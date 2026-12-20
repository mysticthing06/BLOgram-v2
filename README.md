# BLOgram — Portable Windows Uygulaması (.exe)

Bu depo, `app/BLOgram.html` uygulamasını **Electron** ile sarıp GitHub Actions üzerinde otomatik olarak tek dosya portable **`BLOgram.exe`** haline getirmek için hazırlanmıştır.

## GitHub'da `BLOgram.exe` Derleme Adımları

1. GitHub'da **yeni bir repo** oluştur (ör. `BLOgram`).
2. Bu ZIP içindeki **tüm dosya ve klasörleri** (gizli `.github` klasörü dahil!) deponun kök dizinine yükleyip `main` dalına push et.
   - *Not:* Tarayıcıdan sürükle-bırak yaparken `.github` klasörü görünmeyebilir. Git ile push etmen veya GitHub'da **Add file → Create new file** diyerek `.github/workflows/build.yml` dosyasını manuel eklemen en garantisidir.
3. Depoda **Actions** sekmesine gir. `Build BLOgram Portable (.exe)` iş akışı otomatik başlar (istersen **Run workflow** ile elle de başlatabilirsin).
4. Derleme tamamlanınca (genellikle 2–4 dakika) ilgili çalışmaya tıkla ve en alttaki **Artifacts** bölümünden **`BLOgram-Windows-Portable`** dosyasını indir.
5. İndirdiğin ZIP'in içinden **`BLOgram.exe`** çıkar — kurulum gerekmeden doğrudan çalıştırabilirsin!

### İsteğe Bağlı: Releases Sekmesine Eklemek
Bir sürüm etiketi push edersen `BLOgram.exe` otomatik olarak **Releases** sayfasına da yüklenir:
```bash
git tag v1.0.0
git push origin v1.0.0
```

## Taşınabilir Veri (Auto-Save)
- `BLOgram.exe` çalıştırıldığında, bulunduğu klasörde yazma izni varsa otomatik kayıt (`localStorage`) verilerini yanındaki **`BLOgram-Data`** klasöründe saklar.
- Böylece programı USB bellekte taşırken projelerin de yanında kalır.
- Şifreli/şifresiz JSON yedekleme, PNG/JPG/SVG indirme, pano kopyalama ve Web Crypto (AES-256-GCM) özellikleri Chromium motoru sayesinde tam uyumlu çalışır.

## Kendi Bilgisayarında Derlemek İstersen
Node.js 20+ kuruluysa:
```bash
npm install
npm run build:win
```
Çıktı `dist/BLOgram.exe` konumunda oluşur.
