import type { Project, ReferenceItem, Service } from "./types";

function sid(n: number) {
  return `00000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
}

function service(
  n: number,
  sort: number,
  slug: string,
  title: string,
  excerpt: string,
  seoTitle: string,
  seoDescription: string,
  content: string,
): Service {
  return {
    id: sid(n),
    title,
    slug,
    excerpt,
    content,
    cover_url: `/images/hizmetler/${slug}.jpg`,
    seo_title: seoTitle,
    seo_description: seoDescription,
    sort_order: sort,
    published: true,
  };
}

export const relatedSlugs: Record<string, string[]> = {
  "mafsalli-tente": ["cift-acilir-mafsalli-tente", "koruklu-tente", "kafe-restoran-tente"],
  "cift-acilir-mafsalli-tente": ["mafsalli-tente", "kafe-restoran-tente", "gunes-semsiyesi"],
  "koruklu-tente": ["mafsalli-tente", "kafe-restoran-tente", "sabit-tente"],
  "sabit-tente": ["seffaf-branda", "kis-bahcesi", "koruklu-tente"],
  "kafe-restoran-tente": ["mafsalli-tente", "koruklu-tente", "gunes-semsiyesi"],
  "seffaf-branda": ["kis-bahcesi", "sabit-tente", "kafe-restoran-tente"],
  "kis-bahcesi": ["seffaf-branda", "kamelya", "sabit-tente"],
  "gunes-semsiyesi": ["kafe-restoran-tente", "kamelya", "mafsalli-tente"],
  kamelya: ["gunes-semsiyesi", "kis-bahcesi", "sabit-tente"],
  "otopark-brandasi": ["kamyonet-brandasi", "tekne-brandasi", "kamuflaj-branda"],
  "kamyonet-brandasi": ["motokurye-sepet-brandasi", "otopark-brandasi", "tekne-brandasi"],
  "tekne-brandasi": ["kamyonet-brandasi", "otopark-brandasi", "kamuflaj-branda"],
  "golf-araci-buggy-brandasi": ["otopark-brandasi", "kamyonet-brandasi", "kamuflaj-branda"],
  "motokurye-sepet-brandasi": ["kamyonet-brandasi", "tekne-brandasi"],
  "kamuflaj-branda": ["isci-cadiri", "otopark-brandasi", "tekne-brandasi"],
  "isci-cadiri": ["kamuflaj-branda", "otopark-brandasi", "sabit-tente"],
};

export const seedServices: Service[] = [
  service(
    1,
    1,
    "mafsalli-tente",
    "Mafsallı tente",
    "Kol mekanizmasıyla açılıp toplanan mafsallı tente; teras, balkon ve dükkan önü için ölçüye göre hazırlanır.",
    "Antalya Mafsallı Tente",
    "Antalya’da mafsallı tente; teras, balkon ve dükkan önüne ölçü alınarak kurulur. Keşif, imalat ve montaj Muratpaşa’dan yapılır.",
    `Antalya’da mafsallı tente, duvara veya taşıyıcı profile bağlanan kollarla açılan ve kullanılmadığı zaman toplanan bir gölgeliktir. Güneş açısı değiştikçe kolun eğimi ayarlanır; kumaş gergin kalır, su birikmesi azalır.

Pusula Tente mafsallı sistemleri yerinde ölçüyle hazırlar. Genişlik, çıkıntı ve montaj yüksekliği mekâna göre belirlenir.

## Nerede kullanılır

- Ev terası ve balkon
- Dükkan ve ofis önü
- Kafe ve restoranın dar cephesi
- Tek yönde gölge istenen geçitler

## Nelere bakılır

- Çıkıntı büyüdükçe kol ve kumaş seçimi değişir.
- Rüzgar alan cephede kumaşın toplanabilir olması işe yarar.
- Montaj duvarı veya çelik konstrüksiyon yükü taşımalıdır.
- Renk, cepheyle birlikte seçilir; kumaş sonradan değiştirilebilir.

Keşifte cephe, güneş yönü ve yağmur akışı birlikte konuşulur. Uygun olmayan genişliğe büyük bir kol zorlanmaz.`,
  ),
  service(
    2,
    2,
    "cift-acilir-mafsalli-tente",
    "Çift açılır mafsallı tente",
    "İki yana açılan mafsallı tente, ortaya aldığı alanı iki yönden gölgeler. Geniş teras ve sıralı oturma için uygundur.",
    "Antalya Çift Açılır Mafsallı Tente",
    "Antalya’da çift açılır mafsallı tente, geniş teras ve kafe oturmalarında iki yöne gölge verir. Ölçü ve montaj yerinde yapılır.",
    `Antalya’da çift açılır mafsallı tente, tek koldan değil iki yönden açılır. Ortadaki taşıyıcıdan iki kanat çıkar; ortaya alınan masa sırası veya geniş teras tek parça gibi gölgelenir.

Tek yöne bakan dar bir balkon için genellikle klasik mafsallı tente yeter. Çift açılır model, oturmanın iki yanında da güneş varsa anlam kazanır.

## Nerede kullanılır

- Geniş teras ve bahçe oturması
- Ortadan bölünmüş kafe düzeni
- İki cephesi açık dükkan önü

## Nelere bakılır

- İki kanadın çıkıntısı ayrı ayrı ölçülür.
- Ortadaki direk veya profil, iki kanadın yükünü birlikte taşır.
- Kanatlar bağımsız toplanabildiği için bir taraf kapatılıp diğeri açık bırakılabilir.
- Rüzgar ve yağmur yönü iki cephe için de kontrol edilir.

Kurulumdan önce oturma planı konuşulur. Masa dizilimi belli olmadan kol boyu seçilmez.`,
  ),
  service(
    3,
    3,
    "koruklu-tente",
    "Körüklü tente",
    "Körük gibi katlanan tente, dükkan ve kaldırım üstünde geniş bir alanı örter; kullanılmadığında toplanır.",
    "Antalya Körüklü Tente",
    "Antalya’da körüklü tente, dükkan önü ve kaldırım üstü için katlanır. Genişlik ve saçak payı ölçüye göre belirlenir.",
    `Antalya’da körüklü tente, makas kollarla katlanan ve açıldığında düz bir saçak oluşturan sistemdir. Mafsallı tenteye göre daha geniş bir alın boyunu tek parçada örtmek için tercih edilir. Kumaş kat yerlerinden toplanır, vitrin veya kapı önü açılabilir kalır.

## Nerede kullanılır

- Dükkan ve market önü
- Kafe kaldırım düzeni
- Geniş vitrin saçağı
- Yan yana birleşen iş yerleri

## Nelere bakılır

- Kaldırım ve saçak payı, açılan derinliği sınırlar.
- Komşu dükkanla birleşen hatlarda derz ve su akışı ayrıca çözülür.
- Ön etek, yağmuru dükkan cephesinden uzağa alır.
- Tabela veya aydınlatma, toplanmış halde de kapıyı kapatmamalıdır.

Keşifte cephe boyu, kapı yerleri ve yağmur inişi birlikte işaretlenir.`,
  ),
  service(
    4,
    4,
    "sabit-tente",
    "Sabit tente",
    "Sabit tente, çelik veya alüminyum iskelet üzerine gerilen, sürekli duran bir örtüdür. Teras ve geçişlerde dört mevsim yerinde kalır.",
    "Antalya Sabit Tente",
    "Antalya’da sabit tente, iskelet üzerine gerilen sürekli gölgeliktir. Teras, geçit ve dükkan saçağında ölçüye göre kurulur.",
    `Antalya’da sabit tente açılıp kapanmaz. İskelet mekâna göre kurulur, kumaş veya branda üzerine gerilir. Eğim, suyun birikmeden akması için verilir. Rüzgarı çok alan yerde açıklıklar ve bağlantı noktaları buna göre sıklaştırılır.

Toplanabilir bir sistem isteniyorsa mafsallı veya körüklü tente daha doğru seçimdir. Gölgenin sürekli kalması gerekiyorsa sabit model sade ve dayanıklı bir çözümdür.

## Nerede kullanılır

- Teras ve bina girişi
- Dükkan saçağı
- Geçit ve yükleme alanı
- Kış bahçesine geçiş veren yan cephe

## Nelere bakılır

- Eğim ve oluk, yağmur suyunu kontrollü indirir.
- İskelet mevcut duvar, döşeme veya zemine bağlanır.
- Kumaş gerginliği mevsimle kontrol edilir.
- Şeffaf bölüm istenirse sabit hat şeffaf branda ile birleştirilebilir.

Ölçü, taşıyıcıların oturacağı noktalar belli olduktan sonra kesinleşir.`,
  ),
  service(
    5,
    5,
    "kafe-restoran-tente",
    "Kafe ve restoran tente",
    "Kafe ve restoran tenteleri açık oturmayı güneşten ve kısa süreli yağmurdan korur. Düzen, masa planına göre kurulur.",
    "Antalya Kafe ve Restoran Tente",
    "Antalya’da kafe ve restoran tenteleri açık oturmayı güneş ve yağmura göre düzenler. Sistem, masa planına göre seçilir.",
    `Antalya’da kafe ve restoran tenteleri tek bir model değildir. Dar cephede mafsallı tente, kaldırım boyundaki vitrinde körüklü tente, sürekli açık bahçede sabit tente veya şemsiye daha doğru olur. Seçim, masa sırasına ve cephenin rüzgarına göre yapılır.

Amaç vitrini kapatmak değil, oturan misafirin günün büyük bölümünde gölgede kalmasıdır. Kumaş rengi mekânın cephesine eşlik eder; logo veya yazı bu sayfanın konusu değildir.

## Nerede kullanılır

- Kaldırım üstü masa sırası
- Bahçe ve avlu oturması
- Otel ve pastane terası
- Akşam da kullanılan yarı açık alan

## Nelere bakılır

- Masa planı değişecekse toplanabilir sistem daha esnektir.
- Yağmur kısa sürüyorsa eğim ve ön etek yeter; kışın kapatılacaksa şeffaf branda ayrıca düşünülür.
- Komşu işletme ve kaldırım sınırı ölçünün dışına taşmaz.
- Aydınlatma ve ısıtıcı, tente altında güvenli mesafede kalır.

Keşif, servis saatinden önce veya sonra, masa dizilişi yerindeyken daha net sonuç verir.`,
  ),
  service(
    6,
    6,
    "seffaf-branda",
    "Şeffaf branda",
    "Şeffaf branda, görüşü kapatmadan rüzgarı ve yağmuru keser. Teras, kafe ve kış bahçesi cephelerinde kullanılır.",
    "Antalya Şeffaf Branda",
    "Antalya’da şeffaf branda, teras ve kafe cephesini görüşü kapatmadan kapatır. Kalınlık ve montaj yerinde seçilir.",
    `Antalya’da şeffaf branda, saydam PVC esaslı bir kapatma malzemesidir. Cam kadar sert değildir; buna karşılık geniş yüzeylerde daha hafif bir çözüm sunar. Doğru gerildiğinde dışarıyı gösterir, rüzgarı ve yağmuru içeride tutar.

Her açıklığa aynı kalınlık uymaz. Rüzgarlı cephe, sürgülü kullanım veya sabit pencere gibi duracak bir yüzey farklı montaj ister.

## Nerede kullanılır

- Kafe ve restoranın kışlık kapatması
- Terasın rüzgar alan kenarı
- Kış bahçesi yan yüzeyi
- Balkonun geçici cephesi

## Nelere bakılır

- Kalınlık, rüzgar ve açıklık boyuna göre seçilir.
- Sarma, sürgü veya sabit montaj kullanım şeklini değiştirir.
- Havalandırma payı bırakılmazsa iç ortam bunalır.
- Birleşim yerleri su sızdırmayacak şekilde bindirilir.

Şeffaf branda kış bahçesinin kendisi değildir. Taşıyıcı iskelet varsa yüzey ona göre kesilir; iskelet yoksa önce taşıyıcı konuşulur.`,
  ),
  service(
    7,
    7,
    "kis-bahcesi",
    "Kış bahçesi",
    "Kış bahçesi, teras veya bahçeyi dört mevsim kullanılan kapalı bir odaya çeviren taşıyıcılı sistemdir.",
    "Antalya Kış Bahçesi",
    "Antalya’da kış bahçesi, teras ve bahçeyi kapalı alana çevirir. Taşıyıcı, çatı eğimi ve cephe malzemesi ölçüye göre kurulur.",
    `Antalya’da kış bahçesi, mevcut terasa veya bağımsız bir alana kurulan kapalı mekândır. Çatı ve yan yüzeyler taşıyıcı bir iskelete oturur. Yüzey cam, polikarbon veya şeffaf branda olabilir. Seçim, alanın ne kadar süre kullanılacağına ve rüzgar yüküne göre yapılır.

Bu bir perde değildir. Zeminden çatıya kadar bir hacim kurulur. Eğim ve su inişi baştan çözülmezse çatıda birikinti oluşur.

## Nerede kullanılır

- Ev terasını kışın da kullanmak
- Kafe ve restoranda dört mevsim oturma
- Havuz veya bahçe kenarında kapalı dinlenme
- Dükkanın arka avlusunu içeri katmak

## Nelere bakılır

- Çatı eğimi ve dere, yağmuru kontrollü indirir.
- Havalandırma penceresi veya açılır kanat, yazın iç ortamı rahatlatır.
- Taşıyıcı, mevcut döşemeye zarar vermeden bağlanır.
- Yan yüzeyde şeffaf branda ile cam arasındaki fark, bütçe ve rüzgarla birlikte anlatılır.

Keşifte kışın oturulacak saat ile yazın açılmak istenen kenar birlikte işaretlenir.`,
  ),
  service(
    8,
    8,
    "gunes-semsiyesi",
    "Güneş şemsiyesi",
    "Bahçe ve kafe için büyük güneş şemsiyesi. Masa üstünü gölgeler; sabit bir iskelet gerektirmez.",
    "Antalya Güneş Şemsiyesi",
    "Antalya’da güneş şemsiyesi, kafe ve bahçe masasının üstünü gölgeler. Çap ve zemin ayağı kullanım yerine göre seçilir.",
    `Antalya’da güneş şemsiyesi, bahçe ve kafe masasının üstünü örten büyük bir gölgeliktir. Yağmur şemsiyesiyle karıştırılmamalıdır. Gövde ortaya veya kenara gelir; kumaş açıldığında masayı ve sandalyeleri içine alır.

Sabit bir saçak kurulamayacak bahçelerde, şemsiye masayı yerinden oynatmadan gölge verir. Rüzgarlı alanda ayak ağırlığı ve kapanabilir olması belirleyicidir.

## Nerede kullanılır

- Kafe ve pastane bahçesi
- Otel havuz kenarı
- Ev bahçesi ve teras masası
- Etkinlikte kısa süreli gölgelik

## Nelere bakılır

- Çap, masadan taşan sandalyeyi de örtmelidir.
- Ortadan ayaklı model masanın ortasına, yandan ayaklı model servis tarafına gelir.
- Zemin toprak, çim veya taş ise ayak tipi değişir.
- Akşam kapanmayan şemsiye rüzgarda zorlanır; kumaşın toplanabilir olması gerekir.

Keşifte masa ölçüsü ve rüzgarın geldiği yön yeterlidir. Büyük bir tente yerine şemsiye yetiyorsa onu söyleriz.`,
  ),
  service(
    9,
    9,
    "kamelya",
    "Kamelya",
    "Kamelya, bahçede oturmak için kurulan çatılı dinlenme alanıdır. Ahşap veya metal iskelet üzerine örtü gerilir.",
    "Antalya Kamelya",
    "Antalya’da bahçe kamelyası, oturmak için kurulan çatılı alandır. Ölçü, zemin ve çatı örtüsü yerinde belirlenir.",
    `Antalya’da kamelya, bahçenin içinde kendi başına duran küçük bir çatılı alandır. Bank, masa veya boş bir zemin etrafına kurulur. İskelet ahşap ya da metal olabilir. Çatı kumaş, branda veya daha kapalı bir örtüyle tamamlanır.

Kış bahçesinden farkı, dört mevsim kapalı bir oda olmak zorunda olmamasıdır. Yazın gölge, yağmurda üstü kapalı bir oturma verir. Yanlar açık kalabilir veya sonradan şeffaf branda ile kapatılabilir.

## Nerede kullanılır

- Ev bahçesi
- Site ve tesis bahçesi
- Kıraathane ve çay bahçesi
- Havuz kenarı dinlenme

## Nelere bakılır

- Zemin, direklerin oturacağı kadar sağlam olmalıdır.
- Çatı eğimi suyu oturma alanının dışına atar.
- Yan kapatma baştan isteniyorsa direk aralığı ona göre bırakılır.
- Ağaç ve sınır duvarı, çatı saçağını kesmemelidir.

Yerleşim, bahçedeki yol ve mevcut ağaçlara göre çizilir.`,
  ),
  service(
    10,
    10,
    "otopark-brandasi",
    "Otopark brandası",
    "Otopark brandası, araç üstünü güneş, yağmur ve doludan koruyan gergin bir örtüdür. Tek araçtan sıralı park alanına kadar kurulur.",
    "Antalya Otopark Brandası",
    "Antalya’da otopark brandası araçları güneş ve yağmurdan korur. Direk aralığı ve eğim yerinde hesaplanır.",
    `Antalya’da otopark brandası, araçların üstüne gerilen taşıyıcılı bir örtüdür. Amaç aracı kilitli bir garaja almak değil; güneşin solmasını, yağmurun ve dolunun üst yüzeye vurmasını azaltmaktır. Branda gergin durur, ortasında su göllenmez.

Tek araçlık bir ev önü ile sıralı bir saha aynı detay değildir. Direk aralığı, araç yüksekliği ve dönüş payı değişir.

## Nerede kullanılır

- Ev ve site otoparkı
- İş yeri araç sırası
- Servis ve saha aracı parkı
- Kısa süreli araç bekleme alanı

## Nelere bakılır

- İç yükseklik, araç anteni ve bagaj kapağına göre bırakılır.
- Eğim, suyu araç üstünde tutmaz.
- Direkler dönüş yolunu daraltmaz.
- Rüzgarlı arazide bağlantı ve gergi sayısı artırılır.

Keşifte araç boyu, adedi ve zeminin toprak ya da beton olduğu görülür.`,
  ),
  service(
    11,
    11,
    "kamyonet-brandasi",
    "Kamyonet brandası",
    "Kamyonet brandası, kasanın üstünü örter. Yükü yağmurdan ve tozdan korur; sürgülü veya sabit olarak dikilir.",
    "Antalya Kamyonet Brandası",
    "Antalya’da kamyonet brandası, kasa üstünü yağmur ve toza karşı kapatır. Kasa ölçüsüne göre sabit veya sürgülü hazırlanır.",
    `Antalya’da kamyonet brandası, açık kasanın ölçüsüne göre dikilen bir örtüdür. Kasa eni, boyu ve istenen iç yükseklik brandanın kalıbını belirler. Sabit gergi, yükün sürekli kapalı kalacağı işlerde yeter. Sık sık yük alınıp veriliyorsa yan veya arka sürgü daha kullanışlıdır.

Hazır, her kasaya uyan bir branda çoğu zaman potluk yapar. Potluk su tutar ve yolda ses çıkarır. Bu yüzden kasa yerinde ölçülür.

## Nerede kullanılır

- Esnaf ve servis kamyonetleri
- Tarım ve malzeme taşıması
- Soğuk ve yağmurlu hatta çalışan araçlar
- Kasada düzenli yük bulunan işletmeler

## Nelere bakılır

- Kasa içi aksesuar ve kapak payı ölçüye dahildir.
- Branda rengi ve reflektör, gece görünürlüğü için ayrıca sorulur.
- Kayış ve kanca noktaları kasadaki mevcut yuvalara göre dizilir.
- Yüksek yük için yan perde yükseltmesi ayrıca konuşulur.

Aracı getirmeden fotoğrafla yaklaşık konuşulabilir; kesim için kasa ölçüsü gerekir.`,
  ),
  service(
    12,
    12,
    "tekne-brandasi",
    "Tekne brandası",
    "Tekne brandası, karada veya bağlama yerinde tekneyi güneş, yağmur ve tozdan koruyan ölçüye dikilmiş örtüdür.",
    "Antalya Tekne Brandası",
    "Antalya’da tekne brandası, tekneyi güneş, yağmur ve tozdan korumak için tekne ölçüsüne göre dikilir.",
    `Antalya’da tekne brandası, teknenin formuna göre kalıp çıkararak dikilir. Düz bir branda güverteye yapışır, su biriktirir ve bağcıkları zorlar. Kamara, korkuluk ve direk payı brandanın içine işlenir.

Kışın karada duran tekne ile denizde bağlı tekne aynı örtüyü istemez. Kışlık örtü tekneyi tamamen sarar. Seyir veya güneş brandası ise kokpit ya da baş üstü gibi bir bölgeyi açık bırakır.

## Nerede kullanılır

- Çekek ve kışlama
- Marina bağlama yeri
- Kokpit ve başüstü gölgeliği
- Küçük balıkçı ve gezi tekneleri

## Nelere bakılır

- Örtü suyu güvertede göllendirmemelidir.
- Havalandırma payı, kapalı duran teknede nemi azaltır.
- Bağlama noktaları matafora ve korkuluğa zarar vermez.
- Fermuar veya pencere, içeri girişi kolaylaştırır.

Tekne yerindeyken ölçü alınır. Fotoğraf model hakkında fikir verir, kalıbın yerine geçmez.`,
  ),
  service(
    13,
    13,
    "golf-araci-buggy-brandasi",
    "Golf aracı ve buggy brandası",
    "Golf aracı ve buggy brandası, açık kabini yağmur ve güneşten kapatır. Araç ölçüsüne göre şeffaf pencereli dikilebilir.",
    "Antalya Golf Aracı Brandası",
    "Antalya’da golf aracı ve buggy brandası, açık kabini yağmur ve güneşe karşı kapatır. Kalıp araç üzerinden çıkarılır.",
    `Antalya’da golf aracı ve benzeri açık buggy araçlar fabrikadan çoğu zaman üstü açık çıkar. Branda, kabini yağmura ve güneşe karşı kapatan ölçü işidir. Yanlarda şeffaf pencere bırakılırsa sürücü görüşü kapanmaz. Kapı ve fermuar, inip binmeyi güçleştirmeden çözülür.

Her şasi aynı değildir. Direksiyon, bagaj ve koltuk sırası brandanın kesimini değiştirir.

## Nerede kullanılır

- Golf sahası araçları
- Site ve otel içi açık buggy
- Saha ve bakım araçları
- Kısa mesafe personel taşıyan açık kabinler

## Nelere bakılır

- Ön cam görüşü ve silecek payı kapanmaz.
- Kapı açıklığı, brandanın dikiş yerinden yırtılmayacak şekilde bırakılır.
- Araç katlanır veya üstü sonradan takılırsa menteşe payı ölçülür.
- Kışın sürekli takılı duracak örtü ile yalnızca yağmurda geçirilen örtü ayrı kalıptır.

Keşif, araç düz bir zemindeyken yapılır. Tente değil, araca giydirilen bir kabin örtüsü olarak düşünülür.`,
  ),
  service(
    14,
    14,
    "motokurye-sepet-brandasi",
    "Motokurye sepet brandası",
    "Motokurye sepet brandası, kurye kutusunu yağmur ve tozdan kapatan, kutuya göre dikilen bir örtüdür.",
    "Antalya Motokurye Sepet Brandası",
    "Antalya’da motokurye sepet brandası, kurye kutusunu yağmura karşı kapatır. Kapak ve fermuar kutu ölçüsüne göre dikilir.",
    `Antalya’da motokurye sepet brandası, arkadaki taşıma kutusunun kapağıdır. Amaç kutunun içindeki paketi yağmurdan ve yoldaki tozdan korumaktır. Kutu eğik, bombeli veya düz kapaklı olabilir. Branda bu forma oturur; rüzgarda şişip balans bozmaz.

Genel bir motor brandası ile sepet kapağı aynı iş değildir. Sepet kapağı kutunun ağzına kilitlenir, sürüşte açılmaz.

## Nerede kullanılır

- Motokurye ve paket taşıma
- Küçük teslimat filoları
- Pizzacı ve market servis motorları
- Açık sepetli dağıtım araçları

## Nelere bakılır

- Kapak tek elde açılabilmelidir.
- Fermuar veya çıtçıt, eldivenle de çalışır.
- Reflektör şerit, gece görünürlüğüne yardım eder.
- Kutu markası ne olursa olsun ölçü kutunun kendisinden alınır.

Bir kutu örneği veya motorun getirilmesi, kalıbı netleştirir. Filoda aynı kutu varsa ilk kalıp sonrakilere uyarlanır.`,
  ),
  service(
    15,
    15,
    "kamuflaj-branda",
    "Kamuflaj branda",
    "Kamuflaj branda, arazi renginde dokunan örtüdür. Ekipman, römork ve saha malzemesini hem hava şartından hem de uzaktan bakıştan gizler.",
    "Antalya Kamuflaj Branda",
    "Antalya’da kamuflaj branda, arazi renginde bir örtüdür. Ekipman ve saha malzemesi için ölçüye göre kesilir.",
    `Antalya’da kamuflaj branda, deseni araziye yakın bir örtüdür. İşlevi iki yönlüdür: altındaki malzemeyi yağmur ve güneşten korur, uzaktan bakıldığında zeminden daha az ayrılır. Avcılık, kırsal depolama ve saha ekipmanı bunun tipik kullanımlarıdır.

Desen tek başına yetmez. Branda inceyse rüzgarda yırtılır, kuşgözü seyrekse bağ yerinden sökülür. Kalınlık ve kenar güçlendirmesi kullanım süresine göre seçilir.

## Nerede kullanılır

- Kırsal depo ve römork üstü
- Saha ekipmanı ve jeneratör örtüsü
- Av ve gözlem düzeni
- Geçici malzeme yığını

## Nelere bakılır

- Zemin rengine yakın desen seçilir; her arazi aynı deseni istemez.
- Kuşgözü aralığı, bağlama ipinin yükünü dağıtır.
- Kenar şeridi, rüzgarda ilk yırtılan yerdir.
- Üzerinde yürünmeyecek bir örtü ile zemin brandası aynı malzeme değildir.

Ölçü, örtülecek yığının en geniş halinden alınır. Sık değiştirilen yüklerde biraz pay bırakmak bağcığı rahatlatır.`,
  ),
  service(
    16,
    16,
    "isci-cadiri",
    "İşçi çadırı",
    "İşçi çadırı, şantiyede yatma, soyunma veya kısa süreli barınma için kurulan taşınabilir çadırdır.",
    "Antalya İşçi Çadırı",
    "Antalya’da işçi çadırı, şantiye ve saha işlerinde barınma ve soyunma için kurulur. Kişi sayısı ve zemin yerinde değerlendirilir.",
    `Antalya’da işçi çadırı, şantiyede veya geçici bir sahada kurulan barınma ve soyunma çadırıdır. Kalıcı bir yapı değildir. İskelet sökülüp başka noktaya taşınabilir. İç yükseklik, ranza veya soyunma sırası için yeterince bırakılır; kapı ve havalandırma penceresi içeriyi kullanılabilir tutar.

Kaç kişinin kalacağı, çadırın enini ve kapı sayısını belirler. Zeminin çamur olduğu şantiyede taban brandası ayrıca düşünülür.

## Nerede kullanılır

- İnşaat şantiyesi
- Saha ve altyapı işleri
- Kısa süreli ekip konaklaması
- Soyunma ve malzeme bekleme

## Nelere bakılır

- Kişi sayısı ve ranza düzeni iç ölçüyü belirler.
- Rüzgarlı arazide gergi ve kazık sayısı artırılır.
- Kapı yönü, hakim rüzgara ters bakabilir.
- Zemin su tutuyorsa taban ve drenaj birlikte çözülür.

Kurulum yeri görülmeden kişi sayısından ibaret bir çadır önerilmez. Zemin ve rüzgar, ölçünün parçasıdır.`,
  ),
];

export const seedReferences: ReferenceItem[] = [
  {
    id: sid(201),
    name: "TUI Magic Life Jacaranda",
    logo_url: "/images/referanslar/magic-life.png",
    note: "Side, Manavgat",
    sort_order: 1,
    published: true,
  },
  {
    id: sid(202),
    name: "Oldies Hotel",
    logo_url: "/images/referanslar/oldies.png",
    note: "Kaleiçi",
    sort_order: 2,
    published: true,
  },
  {
    id: sid(203),
    name: "Regnum",
    logo_url: "/images/referanslar/regnum.svg",
    note: "Belek. Regnum Carya ve Regnum The Crown.",
    sort_order: 3,
    published: true,
  },
  {
    id: sid(204),
    name: "Lokman Ecza Deposu",
    logo_url: "/images/referanslar/lokman.png",
    note: "Tam Zamanında. Muratpaşa.",
    sort_order: 4,
    published: true,
  },
  {
    id: sid(205),
    name: "Mevlana Petrol",
    logo_url: "/images/referanslar/mevlana.png",
    note: "Antalya",
    sort_order: 5,
    published: true,
  },
  {
    id: sid(207),
    name: "Lavanta Ride",
    logo_url: "/images/referanslar/lavanta.svg",
    note: "Scooter kiralama. Muratpaşa.",
    sort_order: 6,
    published: true,
  },
];

export const seedProjects: Project[] = [
  {
    id: sid(100),
    title: "COP31 Antalya uygulaması",
    slug: "cop31-antalya",
    excerpt:
      "Antalya’da düzenlenen COP31 iklim zirvesi alanında branda ve tente uygulaması yaptık.",
    content: `COP31, 9-20 Kasım 2026 tarihlerinde Antalya’da toplanan iklim zirvesidir. Pusula Tente bu alan için branda ve tente uygulaması yaptı.

## Nasıl çalıştık

Zirve alanı kalabalık, büyük bölümü açık hava ve hava durumu gün içinde değişebilen bir yer. Ölçü alanda alındı. Branda ve tente, o noktanın kullanımına göre hazırlandı ve montajı tamamlandı.

Bu sayfada metrekare, sözleşme unvanı veya belirli bir yapının adı yer almıyor. Uygulama fotoğrafları ayrıca eklenecek.

## Benzer işler

Açık etkinlik, geçici gölgelik, şeffaf kapatma ve branda örtüsü isteyen alanlarda aynı sıra izlenir: yerini görmek, ölçüyü almak, örtüyü hazırlamak ve kararlaştırılan günde kurmak.

Keşif için yazmanız yeterli. Etkinliğin tarihi, alanın kabaca büyüklüğü ve örtünün sürekli mi yoksa toplanır mı duracağı ilk konuşmada netleşir.`,
    cover_url: "",
    location: "Antalya",
    year: "2026",
    seo_title: "COP31 Antalya Tente Uygulaması",
    seo_description:
      "Pusula Tente, Antalya’daki COP31 iklim zirvesi alanında branda ve tente uygulaması yaptı. Keşif ve benzer etkinlik işleri için iletişime geçebilirsiniz.",
    sort_order: 0,
    published: true,
    featured: true,
  },
];
