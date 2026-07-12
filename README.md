# Yapay Zeka Destekli Geliştirmenin Geleceği: BMAD Yöntemi ile Vela Uygulamasını Nasıl İnşa Ettim?

Hepimiz oradaydık: Harika bir uygulama fikriyle bilgisayarın başına geçiyorsunuz, en sevdiğiniz LLM'i (Büyük Dil Modeli) açıyorsunuz ve hevesle ilk prompt'unuzu yazıyorsunuz: *"Bana harika bir planlayıcı uygulaması yap."*

İlk 15 dakika bir mucize gibi hissettiriyor. Ekranınızda kodlar akıyor, bileşenler oluşuyor. Ancak birkaç iterasyon sonra işler çığrından çıkmaya başlıyor. Ajanınız (AI Agent) mimari kararları unutuyor, CSS sınıfları birbirine giriyor ve projeniz adeta bir 'spagetti kod' yığınına dönüşüyor. LLM "halüsinasyon" görüyor ve siz kendinizi uygulamanızı düzeltmek yerine yapay zekayı düzeltmeye çalışırken buluyorsunuz.

Bu tanıdık geldi mi? Yalnız değilsiniz. Yapay zeka devrimi kod yazmayı demokratikleştirdi, ancak mimari disiplini ortadan kaldırmadı. İşte tam bu noktada, AI destekli yazılım geliştirmenin kurallarını yeniden yazan bir paradigma devreye giriyor: **BMAD (Business, Management, Architecture, Development).**

Bu yazıda, BMAD yönteminin ne olduğunu, Tweek.so esintili ultra-minimalist bir haftalık planlayıcı olan **Vela**'yı bu yöntemle nasıl sıfırdan inşa ettiğimizi ve sizin de kendi AI-First (Yapay Zeka Odaklı) projelerinizi nasıl ustaca yönetebileceğinizi adım adım inceleyeceğiz.

---

## Yapay Zekaya "Şapka" Taktırmak: BMAD Yöntemi Nedir?

Yapay zekaya doğrudan kod yazdırmaya çalıştığınızda, ondan aynı anda bir **Ürün Sahibi (Product Owner)**, **Proje Yöneticisi (Project Manager)**, **Yazılım Mimarı (Software Architect)** ve **Geliştirici (Developer)** olmasını istersiniz. Çoğu LLM bu bilişsel yükün altında ezilir.

BMAD (Business, Management, Architecture, Development), bu kaosu ortadan kaldıran basit ama dahice bir çerçevedir. Projenizin ana dizinine yerleştirdiğiniz `.md` (Markdown) tabanlı "persona" dosyalarıyla, yapay zekanın sadece o anki rolüne odaklanmasını sağlarsınız. 

- **Business (İş / Vizyon):** `po.md` (Product Owner) ve `ux-expert.md`. Uygulamanın *ne* olduğunu ve *nasıl* hissettirmesi gerektiğini tanımlar.
- **Management (Yönetim):** `pm.md` (Project Manager) ve `sm.md` (Scrum Master). Epic'leri, hikayeleri (stories) ve proje durumunu (task.md) takip eder.
- **Architecture (Mimari):** `architect.md` ve `analyst.md`. Kullanılacak teknolojileri (Tech Stack) ve veri akışını kilitler.
- **Development (Geliştirme):** `dev.md` ve `qa.md`. Kodlama standartlarını ve test süreçlerini belirler.

AI bir özellik eklemeden önce bu dosyaları okur ve kendi kendine şunu sorar: *"Bir mimar olarak bu koda nasıl yaklaşmalıyım? Bir UX uzmanı olarak bu butonu nasıl tasarlamalıyım?"*

---

## Gerçek Dünya Vakası: Vela'nın Doğuşu

Vela, gereksiz özelliklerden arındırılmış, "kağıt" hissi veren, minimalist bir haftalık planlayıcı vizyonuyla ortaya çıktı. BMAD yöntemini kullanarak onu 17 Epic'ten oluşan çevik (agile) bir sprint ile geliştirdik.

### 1. Vizyonun ve Mimarinin Kilitlenmesi (Epic 1-5)
Hiç kod yazdırmadan önce, yapay zekaya BMAD dosyalarını oluşturttuk. **Architect** persona; Vite, React 18, `@dnd-kit` ve Vanilla CSS'i zorunlu kıldı (Tailwind kullanmak kolaya kaçmaktı, saf CSS ile sınırları zorlamak istedik). **UX Expert** persona ise "kırık beyaz arka plan (`#FAFAFA`), pastel renkler ve katı bir minimalizm" kuralını koydu. Bu sayede yapay zekanın arayüze alakasız gölgeler (drop-shadows) veya jenerik UI kitleri eklemesinin önüne geçtik.

### 2. Çekirdek Mühendislik (Epic 6-10)
Görünüm oturduğunda mantığa geçtik. **Mimar**, yerel depolama (`localStorage`) ile senkronize çalışan sağlam bir `useTasks.js` state hook'u tasarladı. Görev detayları için `@tiptap/react` kullanılarak zengin bir metin editörü entegre edildi. 

En zevkli kısım ise **Ürün Sahibinin (PO)** müdahalesiydi: *"Geçmişteki tamamlanmamış görevler asla unutulmamalı, otomatik olarak 'Bugün' sütununa devredilmeli."* AI bu mantığı, uygulama başlatılırken çalışan zarif bir döngü ile tek seferde çözdü.

### 3. Mikro-Etkileşimler ve Tweek Estetiği (Epic 11-17)
Projeyi "iyi"den "mükemmel"e taşıyan yer burasıydı. Sıradan checkbox'ları tamamen kaldırdık ve yerine sadece "hover" durumunda beliren, minimalist tamamlama butonları ekledik. Renkli görevleri, standart defter çizgilerinden kurtarıp `border-radius: 6px` ile özel "hap" (pill) butonlara dönüştürdük.

En zorlu CSS görevi ise **"Sınırsız Izgara (Boundless Grid)"** ve **"İstiflenmiş Hafta Sonu"** tasarımlarıydı. 7 günlük diziyi 6 sütuna indirgedik. Cumartesi ve Pazar aynı sütunu (50/50) paylaştı. Gelişmiş CSS Flexbox geçişleriyle, imleçle (hover) herhangi bir sütunun üzerine gelindiğinde, sütunun akordeon gibi esneyerek genişlemesini (`flex: 1.5`) sağladık. 

**Proje Yöneticisi (PM)** persona tüm bu karmaşık DOM manipülasyonlarını 11. Epic'ten 17. Epic'e kadar satır satır takip ettiği için yapay zeka hiçbir zaman bağlamı (context) kaybetmedi.

---

## BMAD ile Kodlamaya Başlamak İçin Pratik Rehber

BMAD felsefesini anladığımıza göre, şimdi ellerimizi kirletelim. İşte kendi AI projenizi (örneğin Vela'yı) sıfırdan kurmanız için adım adım bir rehber ve en iyi pratikler.

### 1. Araç Seçimi (LLM & IDE)
BMAD çerçevesi, derin bağlam penceresi (context window) ve yüksek mantık yürütme yeteneği gerektirir. 
- **LLM Tavsiyesi:** Mimari kararlar ve karmaşık refactor işlemleri için **Claude 3.5 Sonnet** şu an pazarın tartışmasız lideri. Hızlı prototipleme için **GPT-4o**, Google ekosistemine entegre çalışıyorsanız **Gemini 1.5 Pro** harika alternatiflerdir.
- **IDE Tavsiyesi:** VS Code veya WebStorm kullanabilirsiniz, ancak yapay zekayı doğrudan IDE'nizin içine gömen **Cursor** veya **Windsurf** gibi yeni nesil editörler BMAD dosyalarını bağlama dahil etmede inanılmaz derecede başarılıdır.

### 2. Proje Kurulumu ve Personaların Yaratılması
Öncelikle projenizin iskeletini ve BMAD personalarını oluşturun. Terminalinize şu komutları girin:

```bash
mkdir vela-app && cd vela-app
npx -y create-vite@latest ./ --template react

mkdir -p .bmad-core/agents
touch .bmad-core/agents/po.md \
      .bmad-core/agents/pm.md \
      .bmad-core/agents/architect.md \
      .bmad-core/agents/ux-expert.md \
      .bmad-core/agents/dev.md
```

Sonra yapay zekanıza ilk ve en önemli prompt'u verin:
> *"Sen bir BMAD Uzmanısın. Minimalist, kağıt hissi veren, haftalık bir planlayıcı (Vela) geliştiriyoruz. `.bmad-core/agents/` içindeki markdown dosyalarını benim için doldur. Ürün vizyonunu, kullanılacak teknolojileri (Vite, dnd-kit, Tiptap) ve katı tasarım kurallarını (sıfır dikey kenarlık, pastel renkler) bu dosyalara kaydet."*

### 3. Yapay Zeka Destekli Projeler İçin Git İpuçları (Git Tips)
Yapay zeka çok hızlı kod üretir. Eğer versiyon kontrolünü iyi yapmazsanız, bozulan bir özelliği geri getirmek kabusa dönüşür.
- **Epic Bazlı Commit'ler:** Yapay zekaya asla "Her şeyi tek seferde yap" demeyin. Her Epic veya Story bittiğinde mutlaka commit atın. *(Örn: `git commit -m "Epic 6: Rich Text Modal entegrasyonu tamamlandı"`)*
- **Prompt'ları Commit Mesajına Ekleyin:** Hangi prompt'un hangi kodu ürettiğini hatırlamak için, kritik commit mesajlarının açıklama kısmına AI'a verdiğiniz prompt'u not düşün.
- **Deneysel Branch'ler:** Yapay zekadan riskli bir refactor (örneğin layout yapısını tamamen değiştirmek) istiyorsanız, bunu `main` dalında yapmayın. `git checkout -b refactor/grid-layout` diyerek güvenli bir alanda çalışın.

### 4. Yapay Zekayı Yönetmek İçin İnşa İpuçları (Building Tips)
- **Implementasyon Planları İsteyin:** Yapay zekadan doğrudan kod yazmasını istemeyin. *"Önce 'implementation_plan.md' adında bir dosya oluştur, yapacağın değişiklikleri orada anlat ve benden onay bekle"* deyin. Onayladıktan sonra kodu yazdırmaya başlayın.
- **Mikro-Görevlendirme:** "Uygulamayı güzelleştir" korkunç bir prompt'tur. Bunun yerine, "UX Uzmanı olarak hareket et, gün başlıklarının altına `3px solid` kalınlığında, koyu gri bir ayırıcı çizgi ekle ve kenar boşluklarını (margins) daraltarak daha kompakt bir görünüm elde et" deyin.

---

## Sonuç: Orkestra Şefi Sizsiniz

Yapay zeka, yazılım mühendisliğini öldürmüyor; aksine onu yeniden tanımlıyor. Artık sadece kod yazan kişiler (coder) değiliz; bizler sistem tasarlayan, vizyon belirleyen ve farklı "yapay zeka personalarından" oluşan bir orkestrayı yöneten şefleriz (**BMAD Orchestrators**).

BMAD çerçevesi, LLM'lerin en büyük zayıflığı olan "odak ve bağlam kaybını" sistematik bir avantaja dönüştürüyor. Vela projesi, bu metodolojinin doğru uygulandığında ortaya ne kadar temiz, ölçeklenebilir ve profesyonel ürünler çıkarabileceğinin sadece küçük bir kanıtı.

Bir sonraki projenizde IDE'nizi açtığınızda yapay zekaya doğrudan kod yazdırmayın. Ona önce kim olması gerektiğini söyleyin. Sonuçlara inanamayacaksınız.
