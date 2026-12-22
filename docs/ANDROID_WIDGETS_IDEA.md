# Bozor: Android widget va bildirishnoma g'oyasi (Play Market uchun)

Maket: `android-widgets.html` (brauzerda ochib ko'ring). Bu hujjat o'sha g'oyani saqlaydi va AI agentga berish uchun tayyor prompt beradi.

## 1. G'oya (qisqacha)

Foydalanuvchi ilovani ochmasdan ham marketplace bilan aloqada bo'lsin:

| Nima | Maqsad |
| --- | --- |
| Home screen widgetlari | Savat, buyurtma holati, chaqmoq chegirma taymeri, qidiruv, sotuvchi savdosi |
| Bildirishnomalar | Buyurtma holati, narx tushishi, chat javobi, aksiya, sotuvchiga yangi buyurtma |
| Lock screen | Maxfiy ma'lumotni yashiradigan ixcham ko'rinish |
| Ikonka va splash | Adaptive + mavzuli (monochrome) ikonka, 1 soniyalik splash, app shortcuts |

Dizayn: Dodger Blue `#1E90FF` + oq (Bilol POS rangiga mos). Burchaklar katta (24 dp), yengil soya, animatsiyalar qisqa.

## 2. Widgetlar

| Widget | O'lcham | Ma'lumot | Bosilganda |
| --- | --- | --- | --- |
| Qidiruv paneli | 4x1 | yo'q | `bozor://search` |
| Buyurtma kuzatuvi | 4x2 | buyurtma id, holat, ETA | `bozor://order/{id}` |
| Chaqmoq chegirma | 4x2 | 3 mahsulot, tugash vaqti | `bozor://product/{id}` |
| Savat | 2x2 | soni, jami summa | `bozor://cart` |
| Bugungi savdo (sotuvchi) | 2x2 | summa, haftalik ustunlar | `bozor://seller` |
| Tezkor amallar | 4x1 | yo'q | tegishli deep link |

Qoidalar:
- Jetpack Glance, Material You (dynamic color) bilan mos tushsin.
- Yangilash: WorkManager (kamida 15 daqiqa) va FCM data push. Taymerni widget ichida emas, `Text` ning `setChronometer` / tugash vaqti bilan ko'rsating (batareyani tejash).
- Widget hech qachon maxfiy ma'lumotni (to'liq karta, telefon) ko'rsatmasin.

## 3. Bildirishnoma kanallari

| Kanal id | Nomi | Muhimlik | Izoh |
| --- | --- | --- | --- |
| `orders` | Buyurtmalar | HIGH | progress, "Kuzatish" amali |
| `chat` | Chat | HIGH | `MessagingStyle` + `RemoteInput` (inline javob) |
| `price_drop` | Narx tushishi | DEFAULT | sevimlilar narxi, "Savatga" amali |
| `promo` | Chegirmalar | LOW | `BigPictureStyle`, ovozsiz |
| `seller_orders` | Sotuvchi | HIGH | "Qabul qilish" / "Rad etish" |

Qoidalar:
- Kichik ikonka (`ic_stat_bozor`) faqat oq kontur, shaffof fon.
- `setColor(0xFF1E90FF)`.
- Android 13+: `POST_NOTIFICATIONS` ruxsatini birinchi buyurtmadan keyin, sababini tushuntirib so'rang.
- Lock screen: `VISIBILITY_PRIVATE` + `setPublicVersion()`.
- Bir turdagi xabarlarni `setGroup` bilan guruhlang. Eskirgan xabarga `setTimeoutAfter`.

## 4. Ikonka va splash

- Adaptive icon 108x108 dp: foreground (savat belgisi) markazdagi 66x66 dp ichida, fon `#1E90FF`.
- `<monochrome>` qatlami (Android 13+).
- Splash: `androidx.core:core-splashscreen`, 1 soniyadan oshmasin.
- `shortcuts.xml`: Qidirish, Savat, Buyurtmalarim.
- Play Market: 512x512 ikonka, 1024x500 feature graphic, 1080x1920 skrinshotlar.

## 5. AI agentga prompt (nusxalab bering)

```text
Sen tajribali Android (Kotlin, Jetpack Compose) dasturchisan. Mening mavjud Android ilovamga
(marketplace "Bozor") home screen widgetlari va bildirishnomalarni qo'sh. MAVJUD KODNI BUZMA.

Avval o'qi (o'zgartirma): build.gradle, AndroidManifest.xml, mavjud tema/ranglar, navigatsiya
va deep link sozlamalari, mavjud FCM servisi (bo'lsa). Keyin reja yoz va men tasdiqlagach boshla.

QOIDALAR
- Yangi kutubxona faqat zarur bo'lsa: androidx.glance:glance-appwidget, androidx.work:work-runtime-ktx,
  androidx.core:core-splashscreen. Boshqa kutubxona qo'shma.
- Mavjud arxitektura, nomlash va paket tuzilmasiga mos yoz.
- Rang: asosiy #1E90FF (Dodger Blue), fon oq, burchak 24dp. Material You bilan mos.
- Maxfiy ma'lumotni (karta, telefon) widget va lock screenda ko'rsatma.
- Har bosqichdan keyin loyiha yig'ilishini tekshir (./gradlew assembleDebug) va natijani ayt.

1-BOSQICH: WIDGETLAR (Jetpack Glance)
  a) SearchWidget 4x1: bosilganda bozor://search
  b) OrderTrackerWidget 4x2: buyurtma id, holat, ETA, progress chizig'i. bozor://order/{id}
  c) FlashSaleWidget 4x2: 3 mahsulot + tugash vaqti. bozor://product/{id}
  d) CartWidget 2x2: soni va jami summa. bozor://cart
  e) SellerSalesWidget 2x2 (faqat sotuvchi): bugungi savdo + 7 kunlik ustunlar. bozor://seller
  f) QuickActionsWidget 4x1: Qidirish, Savat, Sevimli, Chat
  - Yangilash: WorkManager (15 daqiqa) + FCM data push. Ma'lumotni mavjud repository dan ol.
  - Har widget uchun res/xml/*_info.xml (minWidth/minHeight, targetCellWidth/Height, previewLayout).

2-BOSQICH: BILDIRISHNOMALAR
  - NotificationChannel: orders(HIGH), chat(HIGH), price_drop(DEFAULT), promo(LOW), seller_orders(HIGH).
  - Buyurtma: setProgress + "Kuzatish" amali. Chat: MessagingStyle + RemoteInput (inline javob).
    Narx tushishi: "Savatga" amali. Aksiya: BigPictureStyle. Sotuvchi: "Qabul qilish"/"Rad etish".
  - Kichik ikonka ic_stat_bozor (oq kontur), setColor(0xFF1E90FF).
  - Lock screen: VISIBILITY_PRIVATE + setPublicVersion().
  - Android 13+: POST_NOTIFICATIONS ruxsatini birinchi buyurtmadan keyin so'ra (sababini ko'rsat).
  - setGroup bilan guruhla, eskirgan xabarga setTimeoutAfter.
  - FirebaseMessagingService ichida data payload ga qarab tegishli kanalga yo'naltir.

3-BOSQICH: IKONKA, SPLASH, SHORTCUTS
  - Adaptive icon (foreground + background #1E90FF + monochrome).
  - core-splashscreen (<= 1 soniya).
  - shortcuts.xml: Qidirish, Savat, Buyurtmalarim.

OXIRIDA: o'zgargan fayllar ro'yxati, qo'lda sinash bosqichlari (qaysi widgetni qo'shib,
qaysi push yuborib tekshirish) va aniq bilmagan joylar. Taxmin qilma, so'ra.
```
