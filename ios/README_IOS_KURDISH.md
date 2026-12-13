# زیندەزانی 12 نوێ — ئەپڵیکەیشنی ڕەسەنی ئایفۆن و ئایپاد (iOS & iPadOS v2.0)

ئەپڵیکەیشنی ڕەسەنی SwiftUI + WKWebView بۆ **ئایفۆن و ئایپاد** (iOS 15+ / iPadOS 15+ Universal)، **١٠٠٪ ئۆفلاین**، تەنها بەندەکانی ١ تا ٨ (بەندەکانی ٩ و ١٠ تەرکن).

## تایبەتمەندییە ڕەسەنەکانی ئایفۆن و ئایپاد
- **Universal iPhone & iPad (`TARGETED_DEVICE_FAMILY = 1,2`):** گونجاو بۆ هەموو قەبارەی ئایفۆن (Dynamic Island / Notch) و ئایپاد (پشتگیری Split View و Slide Over و Apple Pencil).
- **مۆتۆری تەواو ئۆفلاین (`OfflineSchemeHandler`):** تەواوی فایلەکان (٦٩ وێنەی HD، ١٦ مۆشنگرافی، ١,٥٣١ پرسیاری وزاری، ٣ تاقیکردنەوەی ٥٠ پرسیاری، فۆنتی کوردی Noto Sans Arabic) لە ڕێگەی `bio12://app/` ناوخۆییەوە دەکرێنەوە و هەموو لینکێکی دەرەکی بە تەواوی قەدەغە کراوە.
- **بیرخەرەوەی خوێندنی ڕۆژانەی ئۆفلاین (`ReminderManager`):** بە سیستەمی `UNUserNotificationCenter` ڕاستەوخۆ لە دوگمەی `🔔` ـی ناو ئەپەکەوە ئاگادارکردنەوەی ڕۆژانە دادەنێت بێ ئینتەرنێت.
- **چاپکردن و پاشەکەوتکردن بە PDF (`AirPrint`):** دوگمەی چاپکردن ڕاستەوخۆ پەنجەرەی `UIPrintInteractionController` ـی ئایفۆن و ئایپاد دەکاتەوە.

## شێوازی دروستکردنی فایلی `.ipa`
1. **خۆکار لەسەر GitHub Actions (بێ ماکبووک!):** کاتێک فۆڵدەری `Bio12-GitHub-Repo` لەسەر GitHub بار دەکەیت، وۆرکفلۆی `.github/workflows/build-ios-ipa.yml` خۆکارانە لەسەر سێرڤەری `macos-latest` بە Xcode ئەپەکە دروست دەکات و فایلی `Bio12-Master-iOS-iPadOS-v2.0.ipa` ئامادە دەکات بۆ دابەزاندن (AltStore / SideStore / TrollStore / Sideloadly).
2. **لەسەر Mac + Xcode:** فایلەکە لە `Bio12Master.xcodeproj` بکەرەوە، Team ـەکەت هەڵبژێرە، و `Run` یان `Product → Archive` بکە بۆ TestFlight یان App Store.
