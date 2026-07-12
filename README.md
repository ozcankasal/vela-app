# Yapay Zeka ile Kod Yazmanın Gerçek Yüzü: BMAD Yöntemi ve Vela Uygulaması

Hepimizin başına gelmiştir: Aklınızda harika bir uygulama fikri var, hemen bilgisayarın başına geçip favori yapay zeka aracınızı (ChatGPT, Claude vs.) açıyorsunuz. İlk komutu (prompt) veriyorsunuz: *"Bana şık bir planlayıcı uygulaması yaz."* 

İlk 15-20 dakika her şey sihir gibi ilerler. Ekranda kodlar akar, butonlar yerleşir, işler yolundadır. Ancak birkaç ek özellik istemeye başladığınızda işin rengi değişir. Yapay zeka daha önce aldığınız mimari kararları unutur, CSS dosyaları arap saçına döner ve o güzelim proje bir anda "spagetti koda" dönüşür. Bir bakmışsınız, uygulamayı geliştirmeyi bırakmış, yapay zekanın saçmaladığı yerleri (halüsinasyonları) toparlamaya çalışıyorsunuz.

Hadi itiraf edelim: Yapay zeka kod yazmayı çok kolaylaştırdı ama yazılım mimarisini ve disiplinini ortadan kaldırmadı. İşte tam bu noktada, AI destekli geliştirme süreçlerini bir kabus olmaktan çıkarıp profesyonel bir mühendislik sürecine dönüştüren o yöntem devreye giriyor: **BMad Metodu (Build More Architect Dreams).**

Bu yazıda, BMad'in ne olduğunu anlatacak ve bu yöntemi kullanarak sıfırdan geliştirdiğimiz Tweek.so benzeri minimalist planlayıcı **Vela**'yı nasıl ayağa kaldırdığımızı adım adım inceleyeceğiz. (Üstelik projenin tamamını GitHub'a açtık, yazının sonunda kodları nasıl kurcalayacağınızı da bulabilirsiniz!)

---

## Yapay Zekaya Şapka Taktırmak: Nedir bu BMad?

Yapay zekaya doğrudan kod yazdırmaya kalktığınızda, ondan aynı anda hem vizyoner bir ürün sahibi, hem titiz bir proje yöneticisi, hem mimar hem de geliştirici olmasını istersiniz. En gelişmiş modeller bile bu kadar yükü aynı anda taşıyamaz; kolaya kaçıp kötü mimari kararlar alırlar.

**BMad (Build More Architect Dreams)**, fikir aşamasından ajan tabanlı uygulamaya (agentic implementation) kadar tüm süreci kapsayan yapay zeka güdümlü bir geliştirme çerçevesidir (AI-driven development framework). Özelleştirilmiş AI ajanları, rehberli iş akışları ve akıllı planlama ile projenin karmaşıklığına adapte olur.

Pratikte BMad, projenizin içine `.md` (Markdown) dosyaları açarak yapay zekaya farklı "personalar" ve görevler atamanızı sağlar:

- **Ürün Vizyonu ve Tasarım:** `po.md` (Product Owner) ve `ux-expert.md`. Uygulamanın ne olduğu ve nasıl görünmesi gerektiği burada yazar. 
- **Yönetim ve İş Akışları:** `pm.md` (Project Manager). Geliştirme süreçlerini (Epic'leri ve Task'ları) takip eder. Yapay zekanın birinci adımı bitirmeden beşinci adıma atlamasını engeller.
- **Mimari:** `architect.md`. Kullanılacak teknolojileri kilitler. *"React ve Vite kullanacaksın, Tailwind yok, sadece saf CSS!"* gibi katı kurallar buradadır.
- **Geliştirme:** `dev.md`. Kodlama standartlarını belirler.

Böylece yapay zeka bir kod yazmadan önce bu dosyaları okur ve şunu düşünür: *"Bir mimar olarak bu yapıya nasıl yaklaşmalıyım? Bir UX uzmanı olarak bu tasarımı nasıl çizerim?"*

---

## Vela'nın Hikayesi: Kağıt Hissiyatlı Bir Planlayıcı

Vela'yı tasarlarken hedefimiz çok netti: Gereksiz özelliklerden tamamen arındırılmış, ekrana değil de kağıda bakıyormuşsunuz hissi veren bir haftalık planlayıcı. BMAD yöntemini kullanarak projeyi 17 farklı "Epic" (geliştirme adımı) üzerinden ilerlettik.

### 1. Vizyon ve Kurallar (Epic 1-5)
Tek satır kod yazdırmadan önce, yapay zekaya BMAD dosyalarımızı oluşturttuk. **Architect** (Mimar) dosyamızda teknolojileri (Vite, React, `@dnd-kit`) sabitledik. Özellikle Tailwind kullanmasını yasakladık çünkü saf CSS ile mikro detaylara girmek istiyorduk. **UX Expert** dosyamızda ise renk paletini belirledik: *"Kırık beyaz arka plan, pastel renkler ve sıfır gölge (drop-shadow). Sadece ince, çizgili defter benzeri kenarlıklar kullanılacak."*

### 2. Alt Yapının Kurulması (Epic 6-10)
Tasarım kuralları oturduktan sonra işin mantık kısmına geçtik. Tarayıcının yerel deposuyla (`localStorage`) konuşan bir `useTasks.js` hook'u yazdık. **Product Owner** (Ürün Sahibi) dosyasındaki şu kural çok önemliydi: *"Tamamlanmamış görevler asla geçmişte kalmamalı, uygulama açıldığında otomatik olarak 'Bugün' sekmesine devredilmeli."* Yapay zeka bu kuralı okuduğu için döngüyü tek seferde, hatasız kurdu.

### 3. Tweek Estetiği ve İnce Ayarlar (Epic 11-17)
Projeyi asıl parlatan yer burası oldu. Sıradan ve sıkıcı HTML onay kutularını (checkbox) kaldırıp, sadece farenizle üzerine geldiğinizde beliren minimalist ikonlar ekledik. Renkli görevlerin alt çizgisini kaldırıp onlara hap (pill) butonu görünümü verdik.

En çok uğraştığımız kısım **"Sınırsız Izgara"** tasarımıydı. Hafta içi günlerine daha çok yer açmak için Cumartesi ve Pazar'ı aynı sütun içine alt alta yerleştirdik. Sonra sütunlar arasındaki dikey çizgileri tamamen sildik. CSS Flexbox kullanarak, fareyle hangi günün üzerine gelirseniz o günün akordeon gibi hafifçe genişlemesini sağladık. **Project Manager** dosyamız tüm bu süreci adım adım takip ettiği için AI asla ne yaptığını unutmadı.

---

## Kodları İnceleyin: Vela'yı Kendi Bilgisayarınızda Çalıştırın

Eğer BMAD dosyalarının nasıl kurgulandığını ve uygulamanın son halini merak ediyorsanız, tüm projeyi açık kaynak olarak GitHub'a yükledik. 

Hemen şimdi projeyi kendi bilgisayarınıza klonlayıp inceleyebilirsiniz:

```bash
# 1. Projeyi bilgisayarınıza klonlayın
git clone https://github.com/ozcankasal/vela-app.git

# 2. Klasörün içine girin
cd vela-app

# 3. Kütüphaneleri (bağımlılıkları) yükleyin
npm install

# 4. Uygulamayı ayağa kaldırın!
npm run dev
```
Bu adımları tamamladıktan sonra tarayıcınızda `http://localhost:5173` adresine giderek Vela'yı canlı olarak test edebilirsiniz. `.bmad-core/agents` klasörüne girip o bahsettiğimiz persona dosyalarını okumayı unutmayın!

---

## AI Destekli Geliştiriciler İçin Sahadan Tavsiyeler

Vela'yı geliştirirken edindiğimiz tecrübelerden yola çıkarak, kendi projelerinizde işinize yarayacak birkaç kritik ipucu:

### Hangi Araçları Kullanmalı?
- **LLM Seçimi:** Mimari kurmak ve büyük refactor (kod düzenleme) işleri için **Claude 3.5 Sonnet** şu an gerçekten rakipsiz. Ancak daha hızlı ve günlük işlerde **GPT-4o** da oldukça başarılı.
- **IDE (Editör):** VS Code güzel ama yapay zekayı doğrudan projenizin içine gömen **Cursor** veya **Windsurf** gibi yeni nesil kod editörleri hayat kurtarıyor. BMAD dosyalarını bu editörlere okutmak çok daha kolay.

### Git ve Versiyon Kontrolü
Yapay zeka çok hızlı kod üretir. Eğer düzenli commit atmazsanız, bozulan bir yeri geri getirmek eziyete dönüşür.
- **Adım Adım Commit:** Yapay zekaya asla "Şu 5 özelliği birden ekle" demeyin. Her Epic veya özellik bittiğinde `git commit` atın.
- **Prompt'ları Not Alın:** Hangi prompt'un hangi kodu ürettiğini ileride hatırlamak için, verdiğiniz prompt'u commit mesajının açıklamasına eklemeyi alışkanlık haline getirin.
- **Branch (Dal) Kullanımı:** Yapay zekadan riskli bir iş istiyorsanız (örneğin tasarım düzenini baştan aşağı değiştirmek), bunu asla `main` dalında yapmayın. Hemen yeni bir branch açıp orada denemeler yapın.

---

## Kapanış: Artık Birer Orkestra Şefiyiz

Günün sonunda yapay zeka, yazılım mühendisliğini bitirmiyor; tam aksine onu bambaşka bir seviyeye taşıyor. Artık bütün gün amele gibi kod yazan (coder) insanlar değiliz. Bizler sistem tasarlayan, kuralları belirleyen ve farklı yapay zeka personalarından oluşan bir ekibi yöneten "Orkestra Şefleriyiz".

BMAD çerçevesi, LLM'lerin o meşhur "odak kaybı" sorununu çözmek için elimizdeki en güçlü silah. Vela projesi de bu disiplinin ne kadar temiz, sağlam ve profesyonel sonuçlar doğurduğunun canlı bir kanıtı.

Bir sonraki projenizde hemen kod yazdırmaya başlamadan önce durun. Yapay zekanıza önce kim olması gerektiğini söyleyin. Aradaki farka inanamayacaksınız!
