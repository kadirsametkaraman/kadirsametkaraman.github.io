# Kadir Samet Karaman — Portfolio

Sıfır bütçeli, statik kişisel portfolyo. HTML, CSS ve JavaScript dışında build aracı veya ücretli servis gerektirmez.

## Dosyalar

- `index.html` — sayfa yapısı ve metinler
- `styles.css` — görsel kimlik ve responsive tasarım
- `content.js` — proje listesi, e-posta ve sosyal bağlantılar
- `script.js` — mobil navigasyon, proje listeleme ve küçük etkileşimler
- `favicon.svg` — tarayıcı simgesi

## Yayına almadan önce

1. `index.html` içindeki biyografi metinlerini son hâline getir.
2. Gerçek proje kayıtlarını `content.js` içindeki `projects` dizisine ekle.
3. E-posta adresini `content.js` içindeki `email` alanına yaz.
4. İstersen sosyal bağlantıları `socials` dizisine ekle.
5. `index.html` içindeki sayfa açıklaması ve Open Graph metinlerini gözden geçir.

Proje kaydı örneği:

```js
{
  number: "01",
  category: "TİYATRO / OYUN YAZARLIĞI",
  title: "Proje başlığı",
  description: "Kısa proje açıklaması.",
  year: "2026",
  url: "https://proje-bağlantısı"
}
```

`url` boş bırakılırsa proje satırı bağlantı olmaz.

## GitHub Pages ile ücretsiz yayınlama

1. GitHub'da `kadir-samet-karaman` gibi yeni ve **Public** bir repository oluştur. Mevcut private depolarını değiştirme.
2. Bu klasördeki dosyaların tamamını repository'nin kök dizinine yükle.
3. Repository → **Settings** → **Pages** bölümüne gir.
4. **Build and deployment** altında Source olarak **Deploy from a branch** seç.
5. Branch olarak `main`, klasör olarak `/ (root)` seçip **Save**'e bas.
6. GitHub'ın verdiği `https://KULLANICIADI.github.io/REPOSITORY-ADI/` adresini aç.

Not: GitHub Pages ücretsiz planda public repository gerektirir. Bu yalnızca portfolyo deposunu etkiler; diğer private depolar private kalır. Türkiye'den erişimi yayın sonrası farklı internet bağlantılarında ayrıca doğrula.
