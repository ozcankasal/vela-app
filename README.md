# Vela'yı İnşa Etmek: BMAD Çerçevesi ile Tasarlanmış Minimalist Bir Planlayıcı

Hiç tamamen bir Büyük Dil Modeli (LLM - Large Language Model) kullanarak karmaşık, piksel mükemmelliğinde bir web uygulaması oluşturmayı denediniz mi? Eğer denediyseniz, muhtemelen şu acı gerçekle yüzleşmişsinizdir: Yapay zeka, projenin kapsamını, mimarisini veya tasarım kısıtlamalarını çok hızlı bir şekilde unutur. Birkaç komut (prompt) sonrasında projeniz, birbirine uymayan kod parçalarından oluşan bir spagettiye dönüşür.

Bu yazı, Tweek.so'nun temiz ve kağıt benzeri estetiğinden ilham alarak geliştirdiğimiz, son derece minimalist bir haftalık planlayıcı olan **Vela**'nın hikayesidir. Ancak bu sadece bir uygulama geliştirme hikayesi değil; aynı zamanda **BMAD (Business, Management, Architecture, Development - İş, Yönetim, Mimari, Geliştirme)** metodolojisini kullanarak, yapay zekanın "halüsinasyon" görmesini ve kod tabanımızı bozmasını nasıl engellediğimizin hikayesidir.

Vela'yı, yapay zeka ajanımıza (AI agent) kesin ve katı personalar atayarak, tek bir hata bile yapmadan 17 Epic'lik bir ürün yaşam döngüsü boyunca başarıyla yönettik. İşte bunu nasıl başardığımız ve BMAD yöntemini bir sonraki yapay zeka destekli projenize nasıl uygulayabileceğiniz.

---

## BMAD Yöntemi Nedir ve Neden Buna İhtiyacımız Var?

Bir yapay zekaya sadece "Bana bir planlayıcı uygulama yap" dediğinizde, onu aynı anda hem Ürün Sahibi (Product Owner), hem UX Tasarımcısı, hem Yazılım Mimarı, hem de Junior Geliştirici olmaya zorlarsınız. Yapay zeka doğası gereği uzlaşmaya varır; özellikleri bir an önce ortaya çıkarmak için mimari kararları atlar, tasarımı varsayılan (ve genellikle çirkin) kütüphanelere bırakır.

**BMAD yöntemi**, bu rolleri proje deponuz (repository) içinde fiziksel olarak ayrı bağlam dosyalarına (personalar) bölerek bu sorunu çözer. Yapay zeka her adımda hangi şapkayı takması gerektiğini bilir.

Vela projesi için depomuzu şu markdown (.md) dosyalarıyla besledik:
- **`po.md` (Ürün Sahibi - Product Owner):** Projenin katı vizyonunu dikte etti. *"Vela, karmaşık menüleri olmayan, kağıt benzeri, minimalist bir planlayıcı olmalıdır. Geleneksel yapılacaklar listesi uygulamalarının karmaşasından uzak durulacaktır."*
- **`pm.md` (Proje Yöneticisi - Project Manager):** Epic'lerimizi ve Hikayelerimizi (Stories) takip etti. Yapay zekanın 2. aşamayı bitirmeden 5. aşamaya atlamasını engelledi.
- **`architect.md` (Mimar):** Teknoloji yığınını zorunlu kıldı: React 18, Vite, Sürükle-Bırak için `@dnd-kit` ve Tailwind yerine tamamen saf (Vanilla) CSS.
- **`ux-expert.md` (UX Uzmanı):** Tasarım sistemini zorunlu kıldı. Kırık beyaz arka planlar (`#FAFAFA`), pastel renkler ve "kağıt" hissini vermek için ince gri (`#E0E0E0`) sınır çizgileri.
- **`dev.md` ve `qa.md`:** Geliştirme standartlarını ve test süreçlerini belirledi.

Tek bir satır kod yazmadan önce yapay zekaya verdiğimiz ilk talimat şuydu: *"BMAD dosyalarını oku ve analiz et."* Bu, yapay zekayı kendi kısıtlamalarını okumaya ve elindeki görev için uygun personayı benimsemeye zorladı.

---

## Vela'yı Geliştirme Yolculuğu

Vela, devasa ve karmaşık tek bir prompt ile inşa edilmedi. 17 farklı Epic'ten oluşan disiplinli, çevik (agile) bir yaşam döngüsüyle adım adım örüldü. Hikaye üç ana faza ayrılıyordu:

### Faz 1: Temellerin Atılması (Epic 1-5)
İşe en temel gereksinimlerle başladık. Mimar (Architect) persona, Vite + React kurulumunu dikte etti. Başlangıçta yapay zeka, karmaşık kütüphaneler kullanmaya meyilliydi, ancak `architect.md` dosyası onu saf bir 7 günlük flexbox ızgarası (grid) oluşturmaya yönlendirdi. 

Ardından görevlerin günler arasında sürüklenip bırakılabilmesi için `@dnd-kit` entegrasyonu yapıldı. `ux-expert.md` dosyamız "kağıt benzeri estetik" zorunluluğu getirdiği için, yapay zeka ağır alt gölgeler (drop shadows) veya jenerik Bootstrap stilleri kullanmaktan kaçındı; bunun yerine çizgili defter yaprağını taklit eden `1px solid` alt kenarlıklar kullandı.

### Faz 2: Temel İşlevsellik ve Mantık (Epic 6-10)
Görünüm oturduktan sonra, verilerin kalıcılığına ve detaylı düzenleme özelliklerine ihtiyacımız vardı.
- **Yerel Depolama (Local Storage):** Mimar persona, durumu tarayıcının yerel deposuyla senkronize eden sağlam bir `useTasks.js` hook'u (kancası) yazılmasını sağladı.
- **Zengin Metin Editörü:** Kullanıcıların görevlerin içine uzun notlar yazabilmesi için `@tiptap/react` kullanılarak şık bir açılır pencere (modal) entegre edildi.
- **Otomatik Devretme (Automatic Rollover):** Uygulamanın en can alıcı özelliklerinden biri buydu. Ürün Sahibi (PO) persona, geçmiş günlerde kalan ve tamamlanmamış görevlerin unutulmamasını, uygulama açıldığında otomatik olarak "Bugün" (Today) sütununa taşınmasını talep etti. Yapay zeka bu mantığı, uygulama başlatılırken çalışan zarif bir algoritma ile kusursuzca uyguladı.

### Faz 3: "Tweek" Dokunuşu ve İnce Ayarlar (Epic 11-17)
BMAD yönteminin gerçek gücü bu aşamada ortaya çıktı. Amacımız, Tweek.so'nun o inanılmaz tatmin edici, mikro etkileşimlerle dolu arayüzünü (UI) kopyalamaktı. Yapay zekaya basitçe "Bunu Tweek'e benzet" demek yerine, her bir UI ince ayarı için spesifik Uygulama Planları (Implementation Plans) oluşturduk ve BMAD artefaktlarımızı güncelledik:

1. **Görünmez Tamamlama (Hover Interactions):** Geleneksel, sıkıcı HTML onay kutularını (checkbox) tamamen kaldırdık. Sadece görevin üzerine gelindiğinde (`opacity: 1` ile) yavaşça beliren minimalist bir tik işareti ekledik.
2. **Renkli Buton Görevler:** Kullanıcıların görevleri pastel renklerle vurgulayabilmesini istedik. UX persona, bu renkli görevlerin sıradan metin satırları gibi görünmemesi gerektiğini, alt çizginin kaldırılarak onlara köşeleri yuvarlatılmış (`border-radius: 6px`) özel "hap" (pill) butonlar görünümü verilmesini sağladı.
3. **İstiflenmiş Hafta Sonu ve Sınırsız Sütunlar:** Pazartesi'den Cuma'ya kadar olan iş günlerine daha fazla yatay okuma alanı sağlamak için 7 günlük diziyi böldük. Hafta içi günleri kendi geniş sütunlarına sahip olurken, Cumartesi ve Pazar 6. sütunda dikey olarak üst üste istiflendi. Ardından, sütunlar arasındaki tüm dikey çizgileri (border) kaldırarak, sınırları olmayan, tertemiz ve özgür bir ızgara görünümü yarattık.
4. **Akordeon Genişleme:** Tamamen saf CSS flex geçişleri (transitions) kullanarak, fareyle herhangi bir gün sütununun üzerine gelindiğinde o sütunun esneyerek (`flex: 1.5`) genişlemesini ve kesilmiş (truncated) görev metinlerini tam olarak göstermesini sağladık.

Proje Yöneticisi (PM) persona bu görevleri Epic 11'den 17'ye kadar titizlikle takip ettiği için, yapay zeka neyin tamamlandığını ve sırada ne olduğunu asla unutmadı.

---

## Vela'yı Kendi Başınıza Nasıl Çoğaltırsınız: Adım Adım Rehber

Eğer bir yapay zeka kodlama asistanı ve BMAD yöntemini kullanarak Vela'yı kendiniz inşa etmek isterseniz, aşağıdaki pratik adımları takip edebilirsiniz.

### 1. Adım: Proje Dosyalarının Kurulumu
Hiç kod yazmadan önce proje dizininizi oluşturun ve BMAD personalarını yerleştirin.

```bash
# Proje dizinini oluşturun
mkdir Vela
cd Vela

# BMAD persona dizinini oluşturun
mkdir .bmad-core
mkdir .bmad-core/agents

# Persona dosyalarını oluşturun (bunların içini yapay zekanıza doldurtacaksınız)
touch .bmad-core/agents/po.md
touch .bmad-core/agents/pm.md
touch .bmad-core/agents/architect.md
touch .bmad-core/agents/ux-expert.md
touch .bmad-core/agents/dev.md
```

*İpucu: Geliştirmeye başlamadan önce yapay zekanıza "BMAD Uzmanı (BMAD Master)" olarak davranmasını söyleyin ve minimalist bir haftalık planlayıcı için bu dosyaları kesin ve katı kurallarla doldurmasını isteyin.*

### 2. Adım: BMAD Projesinin Yüklenmesi
Personalar hazır olduktan sonra, yapay zekanıza uygulamanın iskeletini kurması için **Mimar (Architect)** ve **Geliştirici (Developer)** olarak hareket etmesi talimatını verin.

```bash
# Mevcut dizinde bir Vite React projesi başlatın
npx -y create-vite@latest ./ --template react

# Mimar persona tarafından istenen bağımlılıkları yükleyin
npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities
npm install @tiptap/react @tiptap/starter-kit @tiptap/extension-placeholder
npm install lucide-react # Minimalist ikonlar için
```

### 3. Adım: Vela Uygulamasını Geliştirme ve Derleme
Artık BMAD dosyalarını okutarak yapay zekayı geliştirme yaşam döngüsü boyunca Epic'ler üzerinden adım adım yönlendirebilirsiniz.

1. **Yapay Zekayı Yönlendirin (Prompt):** *"`.bmad-core/agents/` içindeki BMAD dosyalarını oku. Proje Yöneticisi (PM) olarak hareket et ve Epic'lere dayanarak bir `task.md` listesi oluştur. Ardından, Geliştirici (Dev) olarak Epic 1'i uygulamaya başla."*
2. **İterasyon Yapın:** Her bir arayüz değişikliği için yapay zekayı bir "Uygulama Planı (Implementation Plan)" hazırlamaya zorlayın. Örneğin: *"Sınırsız bir ızgara oluşturmak için sütunlar arasındaki dikey çizgileri kaldırmak istiyoruz. İlk olarak UX Uzmanı olarak hareket et ve tasarım kurallarını güncelle. Ardından CSS değişikliklerini uygula."*
3. **Derleyin ve Test Edin:** Vite'in geliştirme sunucusunu kullanarak uygulamayı sürekli olarak test edin.
   
```bash
# Özellikleri canlı olarak test etmek için yerel geliştirme sunucusunu çalıştırın
npm run dev

# Uygulamanın tüm özellikleri tamamlandığında, canlı ortam için derleyin (build)
npm run build
```

---

## Yapay Zeka ile Kodlama İçin Temel Çıkarımlar

Claude, ChatGPT veya Google'ın gelişmiş kodlama ajanları (agents) gibi araçlar kullanıyorsanız, Vela projesinden edindiğimiz şu üç altın kuralı asla unutmayın:

1. **Yapay Zekanın Doğaçlama Yapmasını Engelleyin:** Bir Ürün Gereksinimleri Belgesi (`PRD.md`) yazın ve yapay zekayı kodlamaya başlamadan önce bunu okumaya zorlayın. Hedefin dışına çıkmasına asla izin vermeyin.
2. **Sorumlulukları Ayrıştırın:** BMAD personalarını kullanın. Bir arayüz (UI) değişikliği istiyorsanız, yapay zekaya şunu söyleyin: *"Önce UX Uzmanı olarak hareket et, spesifikasyonları güncelle; ardından Geliştirici olarak hareket edip kodu yaz."*
3. **Mikro-Epic'ler Yaratın:** Arayüz güncellemelerinizi çok küçük Epic'lere bölün. Vela'yı yaparken, sadece "gün başlığı çizgisini kalınlaştırmak" için bile özel bir Epic oluşturduk. Bu aşırı detaycılık ve parçalara ayırma, yapay zekadan piksel mükemmelliğinde sonuçlar almanızı garanti eder.

### Sonuç
Bugün Vela; sürükle-bırak özelliklerine, zengin metin düzenleyicisine ve karmaşık flexbox mikro animasyonlarına sahip, ışık hızında çalışan, inanılmaz derecede güzel ve duyarlı (responsive) bir haftalık planlayıcı. Üstelik bu uygulamanın her bir satırı, BMAD çerçevesi sayesinde kendi sınırları içinde kalarak mükemmel bir iş çıkaran yapay zeka tarafından yazıldı.

*BMAD yöntemini bir sonraki projenizde uygulamayı deneyin. Yapay zekanızın nasıl sıradan bir 'junior kodlayıcıdan', birbiriyle senkronize çalışan tam donanımlı bir yazılım mühendisliği ekibine dönüştüğüne inanamayacaksınız.*
