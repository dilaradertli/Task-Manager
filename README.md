# 📋 Task Manager Projesi

Task Manager, kullanıcıların günlük görevlerini yönetmelerine yardımcı olan kapsamlı bir web uygulamasıdır. Kullanıcı dostu arayüzü ile görev ekleme, düzenleme, tamamlama ve silme işlemlerini kolayca yapabilir, takvim görünümünde planlama yapabilir ve istatistiklerle üretkenliğinizi takip edebilirsiniz.

## ✨ Temel Özellikler

### 🔐 Kullanıcı Yönetimi
- Kayıt olma ve giriş sistemi
- Şifre güçlülük kontrolü (8+ karakter, büyük/küçük harf, özel karakter)
- Oturum yönetimi (localStorage kullanarak)

### ✅ Görev Yönetimi
- Görev ekleme/düzenleme/silme
- **Görev özellikleri:**
  - Tarih Filtresi
  - Açıklama
  - Görevleri Tamamlama İşaretleme
  - Öncelik seviyesi (Düşük/Orta/Yüksek)
  - Kategori (İş, Kişisel, Aile vb.)

- **Filtreleme:**
  - Tüm görevler
  - Tamamlananlar
  - Bekleyenler
## Gelişmiş Özellikler
**Takvim Görünümü:** Görevleri tarihlere göre görselleştirme

**İstatistikler:**

- Görev tamamlama oranları

- Öncelik dağılımı

- Kategori analizleri

**Bildirimler:** Yaklaşan görevler için hatırlatıcılar

**Tema Desteği:** Açık/Koyu tema seçeneği

## 🛠 Teknoloji Yığını

### Frontend
- **HTML5**: Semantik yapı
- **CSS3**: Özelleştirilmiş değişkenler ve dark/light tema
- **JavaScript**: Dinamik işlevsellik
- **Chart.js**: İstatistiksel veri görselleştirme

### Mimari
- Modüler JavaScript yapısı
- Tek Sayfa Uygulama (SPA) benzeri gezinme
- Responsive tasarım

## 🚀 Kurulum Rehberi

1. **Gereksinimler**:
   - Modern bir tarayıcı (Chrome, Firefox, Edge)
   - VS Code (önerilen)

2. **Adımlar**:
   ```bash
   git clone https://github.com/sizin-repo/task-manager.git
   cd task-manager

   # VS Code ile açın ve Live Server eklentisiyle çalıştırın
## 🏗 Proje Yapısı

```
task-manager/
├── css/
│ └── style.css # Tüm stil kuralları
├── js/
│ ├── auth.js # Kimlik doğrulama işlemleri
│ └── tasks.js # Görev yönetim mantığı
├── index.html # Ana uygulama
├── login.html # Giriş sayfası
└── register.html # Kayıt sayfası
```

##  Katkı Kılavuzu

1. Projeyi forklayın.
2. Yeni bir dal oluşturun. (git checkout -b ozellik/YeniOzellik)
3. Değişikliklerinizi kaydedin. (git commit -m 'Yeni özellik eklendi')
4. Dalınıza gönderin. (git push origin ozellik/YeniOzellik)
5. Pull Request oluşturun.

## Lisans
[MIT License] kapsamında lisanslanmıştır. Daha fazla bilgi için LICENSE dosyasını inceleyebilirsiniz.

## İletişim
Proje Linki: [Task Manager Repo](https://github.com/dilaradertli/Task-Manager.git)

## Proje Sahibi
- **Dilara Dertli:** [https://github.com/dilaradertli]

