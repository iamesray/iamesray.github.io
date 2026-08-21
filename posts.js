/* =========================================================
   BLOG YAZILARI

   Yeni bir yazı eklemek için bu listenin EN BAŞINA aşağıdaki
   gibi bir { } bloğu ekle (en yeni yazı en üstte olmalı):

   {
     slug: "yazinin-url-uzantisi",   // boşluksuz, küçük harf, tire ile
     date: "21 Ağustos 2026",         // görünecek tarih
     title: "Yazının Başlığı",
     excerpt: "Ana sayfada ve listede görünecek kısa özet cümlesi.",
     body: [
       "Birinci paragraf.",
       "İkinci paragraf.",
       "İstediğin kadar paragraf ekleyebilirsin."
     ]
   },

   Kaydettikten sonra index.html ve blog.html sayfalarını
   yenilediğinde yeni yazı otomatik olarak görünür.
========================================================= */

const POSTS = [
  {
    slug: "merhaba",
    date: "21 Ağustos 2026",
    title: "Merhaba, buradayım",
    excerpt: "Bu köşeyi neden açtığımı ve burada ne bulacağınızı kısaca anlatıyorum.",
    body: [
      "Buraya YouTube, Instagram ve TikTok'ta anlatamadığım şeyleri yazmak için geldim; kısa videoların sığmadığı düşünceler, sahne arkası notlar ve daha uzun soluklu hikayeler için bir yer.",
      "Yeni içerikler geldikçe burayı da güncelleyeceğim. Takipte kalın."
    ]
  },
  {
    slug: "kamera-arkasi",
    date: "14 Ağustos 2026",
    title: "Kamera arkasında neler oluyor?",
    excerpt: "Bir videonun fikir aşamasından yayınlanmasına kadar geçen süreç.",
    body: [
      "Bir video fikri genelde günlük hayatın içinde, hiç beklemediğim bir anda ortaya çıkıyor.",
      "Çekim, kurgu ve paylaşım aşamalarının her biri kendi zorluklarını taşıyor; zamanla bunları da tek tek anlatacağım."
    ]
  },
  {
    slug: "bu-ay-neler-izledim",
    date: "3 Ağustos 2026",
    title: "Bu ay neler izledim, neler dinledim",
    excerpt: "Aylık favorilerimi paylaştığım küçük bir seri başlatıyorum.",
    body: [
      "Bu ay elimden düşürmediğim birkaç dizi ve albüm oldu; onları burada topluca paylaşmak istedim.",
      "Bu tarz listeleri düzenli bir seri haline getirmeyi düşünüyorum, ne dersiniz?"
    ]
  }
];

function formatPostCardHTML(post) {
  return `
    <a class="post-card" href="blog.html?post=${post.slug}">
      <div class="date">${post.date}</div>
      <h3>${post.title}</h3>
      <p>${post.excerpt}</p>
      <div class="read">Devamını oku →</div>
    </a>
  `;
}

function formatPostRowHTML(post) {
  return `
    <a class="post-row" href="blog.html?post=${post.slug}">
      <div class="date">${post.date}</div>
      <div>
        <h3>${post.title}</h3>
        <p>${post.excerpt}</p>
      </div>
    </a>
  `;
}
