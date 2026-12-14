# Görev Takip – TODO App

Web Geliştirme; Javascript Proje Yönergesi kapsamında hazırlanmış, **ReactJS** ile geliştirilmiş bir TODO (görev takip) uygulamasıdır. Veriler tarayıcının **LocalStorage** alanında saklanır, arayüz **Tailwind CSS** ile tasarlanmıştır.

🔗 **Canlı Demo (Netlify):** _NETLIFY_LINKI_BURAYA_

## Ekran Görüntüleri

![Ana sayfa](screenshots/ana-sayfa.jpg)

![Güncelleme işlemi](screenshots/guncelleme.jpg)

## Özellikler (CRUD)

| İşlem | Açıklama |
|---|---|
| **Ekle** | Üstteki kutuya görev yazıp **Ekle** butonuna (veya Enter'a) basarak yeni görev eklenir. |
| **Listele** | Görevler liste halinde gösterilir; **Tümü / Aktif / Tamamlanan** filtreleri ile listelenebilir. |
| **Güncelle** | **Güncelle** butonu ile görev başlığı düzenlenir; kutucuk ile görev tamamlandı olarak işaretlenir. |
| **Sil** | **Sil** butonu ile onay alınarak görev silinir. |

Tüm değişiklikler LocalStorage'a kaydedilir; sayfa yenilense de görevler kaybolmaz.

## Kullanılan Teknolojiler

- [ReactJS 19](https://react.dev/) + TypeScript
- [Vite](https://vite.dev/) (kurulum ve derleme aracı)
- [Tailwind CSS 4](https://tailwindcss.com/)
- LocalStorage
- Netlify (yayına alma)

## Proje Klasör Yapısı

```
gorev-takip/
├── public/
├── screenshots/            # Proje ekran görüntüleri
├── src/
│   ├── Components/         # Tekrar kullanılabilir bileşenler
│   │   ├── Header.tsx
│   │   ├── TodoForm.tsx    # Ekle
│   │   ├── TodoItem.tsx    # Güncelle / Sil
│   │   └── TodoList.tsx    # Listele
│   ├── Interfaces/         # TypeScript arayüzleri
│   │   └── Todo.ts
│   ├── Pages/              # Sayfalar
│   │   └── TodoPage.tsx
│   ├── Utils/
│   │   └── storage.ts      # LocalStorage okuma / yazma
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── netlify.toml            # Netlify yayın ayarları
├── index.html
├── package.json
└── vite.config.ts
```

## Kurulum ve Çalıştırma

```bash
git clone <bu-reponun-linki>
cd gorev-takip
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini açın.

Yayın (production) derlemesi için:

```bash
npm run build
```

## Yayına Alma (Netlify)

Repo Netlify'a bağlandığında `netlify.toml` dosyasındaki ayarlar otomatik kullanılır:

- Build command: `npm run build`
- Publish directory: `dist`
