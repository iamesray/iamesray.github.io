# Esra — Kişisel Site

Bu klasörde 4 dosya var:
- `index.html` — ana sayfa
- `blog.html` — blog sayfası
- `style.css` — tasarım
- `posts.js` — **blog yazılarının tutulduğu dosya (güncellemeleri burada yapacaksın)**

## Siteyi ücretsiz yayına almak

En kolay yol **Netlify**:
1. https://app.netlify.com adresine git, ücretsiz bir hesap aç.
2. "Add new site" → "Deploy manually" seçeneğine tıkla.
3. Bu klasördeki 4 dosyayı (index.html, blog.html, style.css, posts.js) sürükleyip bırak.
4. Netlify sana otomatik bir adres verir (örn. `esra.netlify.app`). İstersen ayarlardan kendi alan adını (esra.com gibi) bağlayabilirsin.

Alternatif: **GitHub Pages** de aynı işi ücretsiz yapar, biraz daha teknik kurulum gerektirir.

## Yeni blog yazısı eklemek

1. `posts.js` dosyasını bir metin düzenleyiciyle aç (Not Defteri, VS Code, TextEdit — hepsi olur).
2. `POSTS` listesinin **en başına** şu şablonu kopyala-yapıştır ve içini doldur:

```js
{
  slug: "yazinin-url-uzantisi",
  date: "21 Ağustos 2026",
  title: "Yazının Başlığı",
  excerpt: "Kısa özet cümlesi.",
  body: [
    "Birinci paragraf.",
    "İkinci paragraf."
  ]
},
```

3. Dosyayı kaydet.
4. Eğer Netlify kullanıyorsan, güncellenmiş 4 dosyayı tekrar sürükleyip bırakman yeterli (yeniden "deploy" et).

Yazı otomatik olarak hem ana sayfadaki "Son Yazılar" bölümünde hem de blog.html sayfasında görünür.

## Sonradan eklemek isteyebileceklerin

- **Substack:** Bir hesabın olduğunda söyle, "Beni takip et" bölümüne dördüncü kart olarak ekleyebilirim.
- **Gerçek profil fotoğrafın:** Şu an "E" harfli bir renkli kutu (placeholder) var. Fotoğrafını bana iletirsen `about` bölümüne gerçek görselini yerleştiririm.
- **İletişim formu / e-posta:** İstersen footer'a bir e-posta adresi veya iletişim linki ekleyebiliriz.
