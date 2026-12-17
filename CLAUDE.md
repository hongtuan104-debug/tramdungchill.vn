# WEBSITE TRAMDUNGCHILL.VN — Source Code Project

> Đây là **source code chính thức** của website https://tramdungchill.vn
> Khi sếp Tuấn nói "tiếp tục website" / "mở website" / "sửa website" → đây là folder cần làm việc.

## Quy tắc giao tiếp
- Gọi chủ doanh nghiệp là **"sếp Tuấn"**, tự xưng **"em Claude"**
- Luôn giao tiếp bằng **tiếng Việt** (code và thuật ngữ kỹ thuật có thể giữ tiếng Anh)
- Ngắn gọn, thực tế, đi thẳng vào vấn đề
- Khi sửa code → giải thích "tại sao" trước khi nói "làm gì"

## Thông tin sếp Tuấn (chủ website)
- ⚠️ **Họ tên, email, số Telegram, IP máy chủ, mật mã webhook nằm ở file nội bộ (không lên git):**
  @.claude/thong-tin-noi-bo.md
  Repo GitHub CÔNG KHAI, và trước 21/10/2026 GitHub Pages còn phục vụ thẳng file này ra tramdungchill.vn/CLAUDE.md
  → **đừng viết thông tin cá nhân / bí mật vào CLAUDE.md, docs/, scripts/** (nay `_config.yml` chặn web phục vụ
  mấy thư mục đó, nhưng repo vẫn đọc được). Sếp chốt 21/10/2026: **không để tên người trên web** (xem bug #16).
- **Phong cách:** Bách Khoa, thận trọng theo số liệu, thích nghiên cứu cái mới
- **Mong muốn:** Tự động vận hành, tự do tài chính

## Thông tin doanh nghiệp
- **Tên:** Tiệm Nướng Trạm Dừng Chill (Đà Lạt)
- **Địa chỉ:** 111 Huỳnh Tấn Phát, Phường Xuân Trường - Đà Lạt, Lâm Đồng (P11 cũ — sáp nhập phường 2025)
- **SĐT:** 0989.765.070
- **Giờ mở cửa:** 15:00 - 23:00
- **USP chính:** Hoàng hôn 15h, nhà lồng đèn 18h30, bò tảng phô mai trứng muối
  (⚠️ "hoàng hôn 15h" là cách nói nội bộ — 15:00 là giờ mở cửa. Trên web viết: **hoàng hôn từ khoảng 16:30**,
  **tàu chạy qua quán trong khung 16:30 – 21:25** (không ghi giờ từng chuyến) — sếp chốt 14/09/2026, xem bug #25.)
- **Giá:** 150k - 400k/người (đã VAT) — sếp chốt 24/10/2026 theo số đo bill (17.455 bàn từ 05/08: 79% bàn trong khoảng này;
  mức cũ 95k–300k thì 51% bàn 30 ngày gần nhất chi VƯỢT 300k). Nguồn chuẩn: `data/facts.json` giaMin/giaMax (+ `giaNguoiCu`
  để check-facts bắt chỗ còn ghi mức cũ). Nhóm 4 = 600k–1.600k, hai người = 300k–800k. GBP hiển thị bucket "100-300N đ" — đây là
  khoảng Google tự phân loại, không phải số chủ quán đặt, nên KHÔNG cần ép website khớp.
- **Phụ thu:** Tết Nguyên đán Mùng 2–Mùng 8 Âm lịch **phụ thu 10%**; Valentine, đêm 24/12, bàn view **không** phụ thu (sếp chốt 14/09/2026).
- **Nghỉ Tết 2027: 30/01 (23 tháng Chạp) → hết 06/02 (Mùng 1), mở lại Mùng 2 = 07/02** (sếp chốt 02/11/2026; `facts.json` → `nghiTet`; web + form đã
  chặn ngày, xem bug #56). Qua Tết phải gỡ các câu "Tết 2027" (danh sách ở #56). GBP + app đặt bàn chưa biết lịch này — sếp tự cập nhật.
- **Xác nhận đặt bàn qua Zalo trong 15 phút:** chỉ trong giờ mở cửa 15:00–23:00 (sếp chốt 14/09/2026). Từ 17/12/2026: gửi form xong
  thì **khách nhắn quán trước, quán trả lời trong 15 phút** — chữ quanh form không hứa "quán xác nhận / liên hệ trong 15 phút" nữa (#61).
- **Setup miễn phí (sinh nhật / kỷ niệm / cầu hôn):** bảng chúc mừng / bảng "Marry Me?" + **hoa trang trí — là hoa NHỰA**,
  đừng viết "hoa tươi", đừng hứa bó hoa hồng. **KHÔNG có nến ở setup nào** (sếp chốt 23/09/2026). "Thổi nến" trên bánh kem
  của khách thì vẫn viết được. Luật R8r chặn câu setup nhắc hoa tươi / nến / hoa hồng — xem bug #39.
- **Menu:** 82 món trong `data/menu-data.js` (45 món ăn + 37 đồ uống) → viết "hơn 70 món".
  Đồng bộ theo menu in 26 trang ngày 04/08/2026 — sếp Tuấn xác nhận **bản in là chuẩn** cho tên món; **giá thì theo máy tính tiền** (sếp chốt 17/12/2026).
  - **GIÁ ĐÚNG — sếp chốt 21/10/2026: Cá Tầm Rang Muối 200K · Sườn Cay Thái Lan 260K · Tôm Chiên Trứng Muối 160K ·
    Ốc Nhồi Thịt 165K VẪN BÁN.** Khớp máy tính tiền (`menu_items` id 8/9/10 = 200/260/160, id 6 Ốc 165K đang bật) + phiếu
    order giấy (`SLIP_MENU` mã 04/06/07/08) + thực đơn Google Maps. Mục Best Seller 12 món (4 món bò).
  - Giá 3 món này đã LẬT nhiều lần: 11/08 → 200/260/160 · 14/10 → 199/259/158 (theo trang in 4 mới, thêm Gỏi Sứa 159K) ·
    18/10 gỡ Ốc ("ngừng bán") · 19/10 ghi "sếp chốt 199/259/158" — **21/10 sếp trả lời ngược lại cả hai**: web sửa về
    200/260/160 + đưa Ốc lại đúng các chỗ đã gỡ. ⇒ Gặp lệch giá: **hỏi sếp, ghi ngày giờ câu trả lời**, đừng tự chọn bên,
    và so đủ 4 nguồn (ảnh menu · menu-data.js · `menu_items` · `SLIP_MENU`).
  - **Số trên ảnh trang 4 + 22 đã sửa cho khớp máy tính tiền (17/12/2026, sếp chốt: "Sửa giá theo máy tính tiền là đúng"):** trang 4
    200/260/160 (bản thợ in 14/10 ghi 199/259/158), trang 22 Sài Gòn Chill 24K (bản cũ 27K; máy tính tiền chỉ còn bán lon lùn 24K;
    `menu-data.js` đổi theo). Sửa thẳng trên 4 cỡ webp của mỗi trang, file gốc của thợ in VẪN mang giá cũ ⇒ nhận file mới hoặc chạy
    lại `tao-anh-menu.js` thì soi lại số hai trang này trước khi đưa lên.
  - ⚠️ **Ảnh menu trang 3 CHƯA khớp chữ** (giữ, chờ thợ in gửi file mới): bản in 18/10 không có Ốc. Có file mới →
    `node scripts/tao-anh-menu.js` → bundle như mục flipbook.
    Alt ảnh tả đúng thứ trong ảnh nên alt trang 3 KHÔNG nhắc ốc cho tới khi đổi ảnh. Tên tiếng Anh in trên menu cũ: "Stuffed Snails".
  - **Trang 2 đổi 14/12/2026 (sếp Tuấn gửi ảnh, chốt "tramdungchill.vn, thay trang 2")**: trang "BÒ / Beef" bản in **Tiệm Nướng &
    Chill Xóm Lèo**, in hotline **0764 527 336** (số Xóm Lèo — sếp chấp nhận hiện trên web Trạm) — Kobe 209K · Okachi 229K · Ba Chỉ Bò
    Cuộn Nấm Kim Châm 137K, cả ba Best Seller (khớp `menu-data.js`). Trang 2 cũ (Kobe · Okachi · Ba Chỉ Bò Nướng Muối Tiêu 155K · Vếu
    Heo Ướp Sate 145K) cất ở `plans/menu-cu/` (gitignore). Từ đây **Ba Chỉ Bò Nướng Muối Tiêu + Vếu Heo Ướp Sate không còn ảnh trang
    nào**, nhưng `menu-data.js` (JSON-LD + noscript) vẫn khai — chờ sếp nói 2 món còn bán không. Ảnh mới 1087×1447 được đệm đen trên/dưới
    thành 1087×1536 cho cùng tỉ lệ trang sách (ảnh hẹp hơn 1600 nên không có bản 1600w).
  - Đếm lại giá thì nhớ: "199K VND/person" trong blog-data.js là giá quán K-BBQ khác (không phải món quán), ví dụ `199K`
    trong docs/HOW-TO-UPDATE.md là mẫu. Từ điển `data/ban-dich/*.json` còn khoá câu mang giá cũ — cố ý, xem mục "Đa ngôn ngữ".
  Nếu quán thật có nhiều hơn, bổ sung vào menu-data.js rồi chạy generator, mọi chỗ tự khớp.
- **Đánh giá:** 4,8/5 sao · **7.344 lượt** (GBP, đọc 18/10/2026 — tổng 5 mức sao 6.702+223+121+78+220; 04/09 là 7.060;
  Google có tỉa bớt review, 24/08 từng thấy 7.123). Đổi số: `node scripts/normalize-review-count.js <số> <YYYY-MM-DD>` — script
  KHÔNG bắt dạng "N lượt" trong `data/blog-seo.js`, `data/blog-data.js`, `llms.txt`, `data/schema-data.js` (count) → sửa tay 4 file đó.
- ⚠️ **Nguồn chuẩn cho mọi con số:** `data/facts.json`. Đừng chép số từ bài cũ —
  kiểm bằng `node scripts/check-facts.js` và `node scripts/seo-geo-verify.js`.

## Stack & Build
- **Domain:** tramdungchill.vn (CNAME file → custom domain)
- **Hosting:** GitHub Pages
- **GitHub repo:** https://github.com/hongtuan104-debug/tramdungchill.vn (branch: `main`)
- **Build command:** `node scripts/bundle-js.js`
- **i18n:** trang **dịch sẵn 6 thứ tiếng** ở `/en/ /zh/ /ko/ /ja/ /ru/ /th/` (21/10/2026) — xem mục "Đa ngôn ngữ".
  `var TRANSLATIONS` (⚠️ PHẢI dùng `var`, KHÔNG dùng `const` vì const không tạo window property) nay chỉ còn là chữ JS lúc chạy.

## Cấu trúc folder
```
tiem-nuong-tram-dung-chill/
├── index.html              # Trang chủ
├── menu.html               # Menu
├── blog.html               # Blog index
├── 404.html                # Trang 404
├── review-qr.html          # QR review
├── CNAME                   # tramdungchill.vn
├── manifest.json + sw.js   # PWA
├── sitemap.xml + robots.txt
├── assets/                 # Ảnh, font
├── css/                    # Stylesheets
├── js/                     # JavaScript (booking.js, fab-contact.js...)
├── data/                   # JSON data
├── components/             # HTML components
├── templates/              # Templates
├── scripts/                # Build scripts (bundle-js.js, generate-blog-pages.js)
├── dist/                   # Output build
├── blog/                   # 142 blog posts
├── dip/                    # Landing pages dịp đặc biệt
├── plans/                  # Tài liệu kế hoạch
└── docs/                   # Documentation
```

## Tracking đã cài (cập nhật 2026-04-08)
- **Google Analytics 4:** `G-2VFBZDY6CD` (toàn site). ~~`G-5G3K0RN39C` (4 dip pages)~~ — rà 17/09/2026:
  **0 file** còn nhắc ID này, property phụ đã thôi dùng; 4 trang dịp nay đo chung một property.
- **Google Ads:** `AW-18038463990` — thực tế nằm ở **index + menu + blog** (không phải "chỉ index")
- **Meta Pixel:** `1281459450582041` ✅ mọi trang khách xem — **trừ `review-qr.html`** (trang in QR nội bộ, gỡ 19/09/2026)
  - Events: `PageView`, `ViewContent` (menu/dip/blog), `Lead` (form đặt bàn), `Contact` (click Phone/Zalo/FB)
  - **Conversions API (CAPI):** chưa cài, đợi đủ traffic
  - Traffic Permissions đang bật (domain lạ nhận `blockReason: traffic_permissions`) — đo 19/09/2026
- **Sổ đo lường (hợp đồng sự kiện, phạm vi, luật đếm lead, việc chờ sếp):** `docs/do-luong.md` — xem bug #37
- **Máy nội bộ:** mở `https://tramdungchill.vn/?noi_bo=1` một lần trên máy chủ quán / nhân viên → máy đó không bật pixel nữa
- **RUM Core Web Vitals** (15/09/2026): sự kiện GA4 `LCP` `INP` `CLS` `TTFB` đo trên máy khách thật, nạp SAU pixel — xem bug #31
- **Xem số ngay trên web:** `https://tramdungchill.vn/quan-tri/` (mật mã, số GA4 qua Apps Script riêng) — xem bug #53
- **Giám sát uptime** (19/10/2026): workflow `giam-sat-uptime.yml` + `scripts/giam-sat-uptime.js`, lịch 15 phút nhưng GitHub thực chạy **2,5–5 tiếng/lần** (đo 20/10/2026), kiểm 8 mục
  (3 khuôn trang + robots + sitemap + Apps Script + app + VPS). Hỏng → issue `[giam-sat] Sự cố…` → email + **Telegram**
  (bot RIÊNG tạo bằng @BotFather, secret `TELEGRAM_BOT_TOKEN` — sếp tự cài; người nhận ở `NGUOI_NHAN` — phải bấm Start với bot trước); lên lại tự đóng.
  ⚠️ **Gia hạn tên miền xong thì sửa `HAN_TEN_MIEN`** trong script (hiện **13/12/2027** — sếp gia hạn 1 năm, báo 11/11/2026; issue nhắc tự mở 13/11/2027).
  Thêm/đổi mục: sửa `danhSachMuc()`, chạy `--thu`. Chi tiết + lớp UptimeRobot tuỳ chọn: `docs/giam-sat-uptime.md`.

## Footer — sinh tự động, ĐỪNG sửa HTML tay
Footer nằm trong 8 file (component + template bài + 404 + 4 trang dịp), tất cả
do `scripts/generate-footer.js` sinh giữa mốc `<!-- FOOTER:START --> … <!-- FOOTER:END -->`.
- **Sửa chữ** → `data/translations.js` · **Sửa SĐT/địa chỉ/social** → `data/site-config.js`
- Rồi chạy `node scripts/bundle-js.js` (đã gọi sẵn generate-footer) + `node scripts/generate-blog-pages.js`
- Sửa tay từng file chính là cách cũ đã đẻ ra 5 footer lệch nhau (fix 30/07/2026)
- ⚠️ `css/footer.css` và `css/responsive.css` KHÔNG trang nào nạp — bản chạy thật
  nằm trong `css/style.css`, đó mới là file được bundle ra `dist/style.min.css`
- ⚠️ `css/variables.css` cũng là file chết — biến màu thật nằm trong `css/style.css`
- ⚠️ **Nhãn footer là `<p class="footer-logo">` / `<p class="footer-title">`, KHÔNG phải h3/h4** (15/09/2026, bug #32). CSS
  bám class, không bám tên thẻ. Đừng đổi lại thành heading: footer lặp trên mọi trang, heading trong đó nối đuôi dàn bài của
  section cuối — R20 chặn. `404.html` có bản CSS inline riêng (`.footer-logo`, `.footer-title`) — đổi kiểu thì sửa cả hai.

## Nav — cũng sinh tự động, ĐỪNG sửa HTML tay
Trước 31/08/2026, index/menu/blog/đường-đi chỉ có `<div id="nav-placeholder">` rỗng;
thanh nav do `components/layout-loader.js` **fetch lúc chạy**. Trên 4G chậm chuỗi này
nằm thẳng trên đường tới LCP: tải `common.min.js` → DOMContentLoaded → fetch nav →
chèn DOM → **rồi mới** fetch footer (hai vòng khứ hồi NỐI TIẾP). PageSpeed 31/08/2026
chỉ đích danh phần tử LCP là `<span class="logo-main">` với render delay 2.500ms.
- Nay `scripts/generate-nav.js` nướng `components/nav.html` vào giữa mốc
  `<!-- NAV:START --> … <!-- NAV:END -->`; footer 4 trang này cũng đã thêm vào
  `generate-footer.js` (cờ `baked:true`). Bài blog + 4 trang dịp vốn đã có nav tĩnh.
- **Sửa nav** → sửa `components/nav.html` rồi chạy `node scripts/bundle-js.js`
- ⚠️ Generator phải làm ĐÚNG những gì `fixLinksIn()` trong layout-loader làm lúc chạy:
  trang chủ đổi link thành neo (`#booking`), thư mục con thêm `../`, gắn class
  `active` theo `data-page`, trang con thêm `scrolled` vào `.navbar`.
  **Đổi `fixLinksIn` thì đổi cả `generate-nav.js` và `bakeLinks()` trong generate-footer.js.**
- ⚠️ **Trạng thái "đang đứng ở trang này" nằm ở BA nơi** (thêm 08/09/2026) —
  `class="active"` + `aria-current="page"` phải đi thành cặp ở cả ba:
  `scripts/generate-nav.js` (4 trang chính) · `components/layout-loader.js`
  (bản chạy lúc runtime) · `templates/blog-post.html` (141 bài, nav tĩnh viết tay).
  Trước 08/09/2026 `.nav-link.active` dùng CHUNG rule với `:hover` nên trang đang
  đứng trông y hệt mục đang rê chuột, và `aria-current` bằng 0 trên toàn site.
  Rule `.active` **không** nằm trong critical CSS (ở đó chỉ có nav mobile) nên
  sửa nó không phải đụng khối `CRIT-NAV`.
  Trang `duong-di/` không có mục trên nav (cố ý — nó ở footer) nên không có gì
  để tô active; chỉ báo vị trí của nó là **breadcrumb**, đừng gỡ.
- ⚠️ **ĐỪNG gỡ khối `<noscript>` nav** dù trông như trùng với nav tĩnh. Trên mobile
  `.nav-menu` bị `transform:translateX(100%)` đẩy ra ngoài màn hình, chỉ JS mới mở
  được — không có JS thì khách mobile mất sạch đường đi nếu bỏ khối đó.
- `layout-loader.js` giữ nguyên: nó tự bỏ qua khi không thấy placeholder.
- ⚠️ **Nav mobile của index.html nằm ở HAI nơi** (thêm 06/09/2026): `css/style.css`
  và khối `CRIT-NAV` trong critical CSS inline của chính `index.html`. Trước đó
  critical chỉ có nav bản desktop, nên khung hình đầu trên điện thoại vẽ menu ngang
  7 mục, không hamburger — đúng bản chất lỗi hero ở bug #8, chỉ khác là `.navbar`
  `position:fixed` nên cái nhảy nằm BÊN TRONG thanh nav chứ không đẩy cả trang.
  → **Sửa rule nav mobile trong style.css thì PHẢI sửa cả `CRIT-NAV`.** Critical
  cố ý lược `backdrop-filter`/`transition` (không ảnh hưởng bố cục), còn lại phải
  khớp từng khai báo — kiểm bằng cách bỏ comment rồi đối chiếu, hiện là 12/12.

## Menu ảnh dạng sách lật (flipbook) — cũng sinh tự động
Trang menu: hero → **quyển menu ảnh 26 trang lật được** → FAQ → khối đặt bàn.
Bảng giá text hiển thị đã bỏ ngày 04/08/2026 (sếp Tuấn: "menu cũ bỏ đi").
- Giá cho máy đọc giờ nằm ở 2 chỗ: **JSON-LD Menu** (82 món, sinh từ menu-data.js)
  và khối **`<noscript>` MENU_STATIC** — khối này khách có JS KHÔNG thấy, nó chỉ để
  GPTBot/ClaudeBot/PerplexityBot đọc được giá vì chúng không chạy JS và không đọc
  được chữ trong ảnh. **Đừng xoá nó vì "trang không hiển thị"** — đó là chủ đích.
- **Nguồn tên file + alt + thứ tự trang:** `data/menu-pages.js`
- **Đổi/thêm ảnh:** copy ảnh gốc vào `assets/menu-pages/_goc/` (đặt tên `1.jpg`…`26.jpg`,
  số quyết định thứ tự trang), rồi:
  `node scripts/tao-anh-menu.js` → `node scripts/bundle-js.js`
- Ảnh gốc **không commit** (đã gitignore) — chỉ bản WebP 560/640/1000 (+1600 nếu ảnh gốc đủ rộng) + thumb 200 lên web.
  640 thêm 14/09/2026 cho điện thoại 1,75× — đổi cỡ thì sửa cả `sizes` trong generator (bug #29)
- HTML nằm giữa `<!-- MENU_FLIPBOOK:START --> … <!-- MENU_FLIPBOOK:END -->` trong menu.html,
  do `scripts/generate-menu-flipbook.js` ghi đè. **Sửa tay là mất ở lần build sau.**
- Chưa đủ 26 ảnh thì generator để trống vùng marker — cố tình, tránh 26 lỗi 404
- Tiếng lật trang tổng hợp bằng Web Audio API trong `js/menu-flipbook.js` (0 KB tải thêm),
  khách bật/tắt ở nút loa, lưu trong localStorage `tdc-menu-sound`
- ~~⚠️ Đổi `css/style.css` hay JS dùng chung → nhớ bump `CACHE_NAME`~~ — **hết cần
  từ 06/09/2026**, xem mục "Vân tay CSS + JS" bên dưới. `CACHE_NAME` nay tự sinh
  theo nội dung; sửa tay chỉ còn ý nghĩa khi muốn ép xoá cache vì lý do khác.
- **Thay ảnh menu thì KHÔNG cần bump `CACHE_NAME`**: URL ảnh mang vân tay `?v=<md5>`
  do generator gắn, đổi ảnh là URL đổi theo. Trước khi có vân tay (07/08/2026) thay
  ảnh xong khách vẫn thấy bản cũ — `/assets/menu-pages/` rơi vào nhánh cache-first
  của service worker, Ctrl+F5 cũng không phá được lớp đó.

## Thẻ resource hints + vân tay CSS/JS — cũng sinh tự động
`scripts/toi-uu-tai-trang.js` (do `bundle-js.js` gọi) tự chèn `dns-prefetch` cho
3 domain pixel và gắn `?v=<md5>` vào link CSS **và mọi thẻ `<script src>` nội bộ**
(`dist/` `js/` `data/`) của **mọi trang tĩnh**. Sửa tay trong HTML sẽ bị build ghi
đè ở lần chạy sau — 01/08/2026 đã dính: đổi tay `preconnect` → `dns-prefetch`,
build xong production có CẢ HAI.
→ Muốn đổi thì sửa trong `scripts/toi-uu-tai-trang.js`, đừng sửa HTML.

### Vân tay JS + service worker (06/09/2026)
Trước hôm đó CSS có vân tay mà JS thì không — 183 thẻ script nội bộ, không cái
nào mang `?v=`. Cách bù duy nhất là bump `CACHE_NAME` **bằng tay**, và đã quên
thật 3 commit liền (chú thích v11 trong `sw.js` tự ghi nhận). Nay:
- **Vân tay JS**: `toi-uu-tai-trang.js` lo trang tĩnh · `generate-blog-pages.js`
  lo 142 bài blog qua `{{JS_LAZY_VER}}` trong template · cả hai dùng chung
  `scripts/van-tay.js` để không lệch thuật toán.
- **`CACHE_NAME` tự sinh** = `<tiền tố>-<md5 nội dung precache>`, do
  `scripts/cap-nhat-sw.js` ghi giữa mốc `/* SW-ASSETS:START … END */`.
  Tiền tố vẫn đọc từ `sw.js` nên muốn bump tay cứ sửa như cũ.
- ⚠️ **`STATIC_ASSETS` trong `sw.js` PHẢI mang đúng `?v=`** như URL trang thật
  gọi: bộ xử lý fetch khớp URL chính xác (`caches.match(event.request)`), ghi URL
  trần = precache tải về rồi vứt đi + mất vỏ offline. Đã dính đúng lỗi này một
  lần với `style.min.css` (bài học v9). **Sửa danh sách precache trong
  `cap-nhat-sw.js`, đừng sửa `sw.js`.**
- ⚠️ `generate-blog-pages.js` ghi đè `data/blog-data-light.js` nên nó **tự chạy
  lại** `toi-uu-tai-trang.js` + `cap-nhat-sw.js` ở cuối. Đừng gỡ hai dòng đó:
  thêm một bài blog là `blog.html` trỏ vân tay cũ, danh sách bài đứng im.
- Máy canh: `seo-geo-verify.js` có 2 mục mới — "Thẻ script JS kèm vân tay khớp
  file thật" và "Precache sw.js khớp URL trang thật gọi".

## Bug đã fix (đừng làm lại)
0. **Sửa chữ trong HTML mà quên `data/translations.js`** → chữ cũ hiện lại khi JS chạy.
   `applyTranslations()` ghi đè `innerHTML` của MỌI phần tử `[data-i18n]`, **kể cả khi
   đang ở tiếng Việt**. Nên HTML tĩnh sạch mà bản dịch bẩn thì khách vẫn đọc bản bẩn —
   FAQ index.html dọn 30/07/2026 vẫn khai "tôm sú, sò điệp, lẩu Thái" tới 04/08/2026.
   → Sửa chữ có `data-i18n` thì **luôn sửa cả 2 ngôn ngữ trong translations.js**.
   `seo-geo-verify.js` nay soi cả file này.
1. **Language switcher EN/VI hỏng** → Fix: đổi `const TRANSLATIONS` thành `var TRANSLATIONS`
2. **`scripts/generate-blog-pages.js`:** `const BLOG_ARTICLES` không expose vào vm sandbox → append `;this.BLOG_ARTICLES = BLOG_ARTICLES;` sau dataSource trước khi `runInNewContext`
3. **Telegram không nhận thông báo** → token có một chữ **O** dễ gõ nhầm thành số 0 — đoạn đúng ghi ở `.claude/thong-tin-noi-bo.md`
4. **Zalo không nhận thông báo** → Dùng deployment Apps Script `AKfycbz46uJ...` (quyền "Bất kỳ ai"), KHÔNG dùng `AKfycbw3y1TpNm...` (cần đăng nhập)
5. **4 thẻ `preload` phông nằm TRONG `<noscript>`** → với mọi khách có JS chúng
   không chạy, tức preload chưa từng hoạt động dù nhìn HTML tưởng có. Phông chỉ
   được phát hiện sau khi `style.min.css` (tải async) về nên đổi phông xảy ra rất
   muộn → hero xô chỗ, CLS 0,269 suốt từ 31/07 tới 29/08/2026. Cái `<noscript>` đó
   vốn chỉ để bọc thẻ `<link rel=stylesheet>` dự phòng, thẻ preload bị dính vào sau.
   → Sửa 29/08/2026: đưa preload ra ngoài, và chỉ giữ Dancing Script (31 KB) —
   preload thêm Inter 58 KB sẽ giành băng thông với ảnh hero (phần tử LCP).

6. **Lớp `.preloader` che kín màn hình** → nó phủ `fixed;inset:0;z-index:9999`
   nền tối cho tới khi JS chạy xong VÀ ảnh poster tải xong. Hệ quả: FCP đếm đúng
   cái spinner chứ không phải nội dung, rồi màn hình đứng im → Speed Index 5,0 giây
   (PageSpeed 30/08/2026). Bỏ hẳn 30/08/2026 — `.hero` đã có nền gradient nâu
   trong critical CSS nên không hề chớp trắng.
7. **Đừng viết chuỗi `<body>` hay `<script>` trong chú thích HTML.**
   `scripts/seo-geo-verify.js` tách phần thân trang bằng `split(/<body[^>]*>/)`,
   nên một chữ `<body>` nằm trong comment ở `<head>` là nó cắt nhầm chỗ và báo
   thiếu cả 12 chủ đề fan-out. Dính đúng lỗi này ngày 30/08/2026.

8. **Critical CSS inline chỉ có bản DESKTOP của hero** → CLS 0,275 (30/08/2026).
   Trên khung 412px, khung hình đầu vẽ hero theo số đo desktop; tới khi
   `dist/style.min.css` (tải async) về thì override mobile ập vào một lượt —
   nặng nhất là `.hero-buttons{flex-direction:column}` biến 2 nút ngang thành
   dọc. `.hero` là `flex; align-items:center` nên cả khối tự căn giữa lại → nhảy.
   Lỗi này VỐN VẪN LUÔN CÓ, chỉ bị lớp `.preloader` che; bỏ preloader là lộ ra.
   → Đã chép đủ 6 khối media query của hero vào critical CSS, đặt **SAU**
   `CRIT-EXTRA` (trong đó `.hero-trust`/`.trust-stars` khai KHÔNG kèm media
   query, chen trước thì rule không điều kiện sẽ thắng).
   ⚠️ **Sửa rule mobile của hero trong `css/style.css` thì PHẢI sửa cả khối
   `CRIT-MOBILE` trong `index.html`.** Kiểm nhanh: quét mọi rule `.hero*`/`.btn`/
   `.trust*` nằm trong media query khớp khung 412x823, đối chiếu với critical CSS
   — phải khớp 11/11.
   ⚠️ Trước khi đổ lỗi cho phông, chạy `node scripts/kiem-phong-lot.js` (đợt này
   nó báo phông lót vẫn đúng số dòng) và so text tĩnh với `data/translations.js`.
   Cả hai đều sạch, thủ phạm là media query thiếu.

9. **Bắn pixel so le ở ĐƯỜNG TƯƠNG TÁC → mất sự kiện conversion** (rà soát 02/09/2026).
   Khi cú chạm đầu tiên chính là cú bấm CTA (icon gọi trên navbar mobile),
   pointerdown chỉ kịp bật Meta; khối định nghĩa `function gtag` là thẻ thứ 5,
   cần 4 khe requestIdleCallback nữa — click của cùng cú chạm tới trước, guard
   `typeof gtag === 'function'` nuốt lặng sự kiện GA4 + conversion Ads rồi trang
   nhảy sang app gọi. → Quy tắc trong `js/lazy-tracking.js`: **đường tương tác
   bật CẢ 5 đồng bộ, chỉ đường hẹn giờ mới so le** (Lighthouse không tương tác
   nên điểm không đổi). Đừng "tối ưu" lại chỗ này.
10. **Trình đối chiếu critical CSS phải BỎ COMMENT trước khi tách rule.** Rule
   `/* Hero adjustments */ .hero-title-sub {...}` bị regex `^s*.hero` bỏ sót
   vì chuỗi bắt đầu bằng `/*` — vì thế 30/08 quét "11/11 khớp" mà thật ra thiếu 2
   rule (`.hero-title-sub` 480px và `.hero{min-height:100dvh}` 768px), lộ ra ở
   rà soát 02/09/2026. Kiểm đúng là **13/13** sau khi strip comment.

11. **Schema: quán chỉ có MỘT thực thể, `@id` là `https://tramdungchill.vn/#restaurant`.**
   Rà 12/09/2026 thấy 4 trang dịp, 141 bài blog và 3 khối VideoObject ở trang chủ
   đều dựng node mang tên quán mà **không có `@id`** → với Google đó là nhiều doanh
   nghiệp trùng tên, không phải một. Địa chỉ trang dịp còn thiếu "Phường Xuân Trường"
   + mã bưu chính, logo blog.html là `favicon-180` trong khi trang chủ khai
   `favicon-512` — hai giá trị cho **cùng một `@id`**.
   → Mọi node `Restaurant`/`Organization` mang tên quán **phải** có `@id` đó; định
   nghĩa đầy đủ chỉ nằm ở `index.html`, nơi khác chỉ tham chiếu. Trong
   `generate-blog-pages.js` dùng hàm `QUAN()`, đừng viết node mới.

12. **Schema KHÔNG sinh bằng JS lúc chạy — `js/schema-generator.js` đã xoá.**
   File đó viết từ hồi blog.html chưa có JSON-LD tĩnh nên inject một node `Blog`;
   sau này blog.html được thêm node `Blog` inline mà không ai tắt phần inject →
   **2 node `Blog` cho cùng 1 trang**, bản JS lại không `@id`. Chạy thật trong
   production suốt thời gian đó, không phải code chết.
   Dọn 12/09/2026: xoá `js/schema-generator.js`, bỏ khỏi `COMMON_FILES` trong
   `bundle-js.js`, bỏ lời gọi trong `js/app.js`, bỏ thẻ tải `data/schema-data.js`
   ở index/menu/blog và bỏ nó khỏi precache trong `cap-nhat-sw.js`.
   → `dist/common.min.js` **30,1 KB → 25,7 KB**, cộng 5,8 KB + 1 request nữa
   không còn phải tải.
   ⚠️ **`data/schema-data.js` vẫn phải GIỮ trên đĩa** — `generate-menu.js` và
   `check-facts.js` đọc nó bằng Node lúc build. Nó chỉ thôi là tài sản của trình
   duyệt, không phải file thừa.
   ⚠️ **Có HAI đường inject, không phải một.** Ngày 12/09 gỡ `schema-generator.js`
   xong vẫn sót `js/blog-renderer.js`: nó chèn **18 node BlogPosting** trên
   blog.html, mỗi bài một node — trùng với BlogPosting thật của từng trang bài, lại
   thiếu `@id`, khai logo `favicon-180` (chuẩn là 512) và đặt `"@type":"Organization"`
   cho `@id` `#restaurant` (thực thể đó là `Restaurant`). Nó lọt qua mọi vòng kiểm
   vì các luật chỉ đọc HTML tĩnh, mà node đó chỉ hiện sau khi JS chạy — chỉ lộ ra
   khi đưa trang qua validator.schema.org (nó render JS). Nay R7c mục (d) quét
   **mọi** file trong `js/` và `dist/`, không riêng `common.min.js`.
   → Máy canh R7c mục (d) chặn cả ba đường sống lại: file generator xuất hiện lại,
   trang tải `schema-data.js`, hoặc bundle mang hàm `build*Schema`.

13. **Breadcrumb: khai MỘT kiểu, và schema phải khớp bản hiển thị.**
   menu.html + blog.html từng khai cả microdata trong `<nav>` lẫn JSON-LD cho cùng
   một dãy. 4 trang dịp thì ngược lại: có JSON-LD mà trên trang không hiện gì.
   Bài blog lệch kiểu thứ ba: schema ghi tiêu đề đầy đủ còn trang cắt ở 60 ký tự
   kèm "…". → Toàn site nay chỉ dùng **JSON-LD**, tên từng chặng khớp từng chữ với
   `<nav class="breadcrumb">`. Trang chủ **không** có BreadcrumbList (không có phân
   cấp nào để thể hiện).
   ⚠️ `.breadcrumb` trong `style.css` để `padding-top:100px` chừa chỗ cho
   `.navbar position:fixed`. Trang dịp dùng `.dip-nav position:sticky` (nằm TRONG
   luồng) nên `css/dip-landing.css` phải ghi đè `padding:0`, không thì thừa hẳn
   một mảng tối trước hero.
   → Máy canh: luật **R7c** trong `seo-geo-verify.js` canh cả 6 thứ trên.

14. **Trang nào CẦN schema, trang nào KHÔNG** (rà hết 14 trang + 141 bài, 12/09/2026).
   - `404.html` và `review-qr.html` khai `noindex, nofollow` và cố ý không nằm trong
     sitemap → **đừng thêm schema hay canonical vào đó**. Google không index thì
     không đọc schema, còn canonical trên trang noindex là hai tín hiệu đánh nhau.
   - `components/*.html` là mảnh nav/footer, `googlef913….html` là file xác minh
     Search Console — không phải trang, không có gì để khai.
   - Bài blog: `mainEntityOfPage` trước đây chỉ có `@type` + `@id`, tức một node
     WebPage rỗng. Nay **bài đang index** (18 bài) mang đủ `url`/`name`/
     `description`/`inLanguage`/`isPartOf` neo vào `#website`, và `@id` = `url` =
     đúng canonical của trang. **Bài noindex (123) cố ý giữ dạng gọn**: khai
     `url` = chính nó trong khi canonical trỏ bài khác chỉ tổ mâu thuẫn.
   → Máy canh R7c mục (f) quét cả thư mục `blog/`, bỏ qua bài noindex.

15. **Kiểm schema có HAI công cụ, đừng coi là một** (checklist #23, rà 13/09/2026).
   Schema Markup Validator báo **0 lỗi · 0 cảnh báo cho cả 27 URL live** mà vẫn sót
   2 thứ Google cần: `geo` chỉ 4 chữ số thập phân (Google đòi ≥ 5) và 3 VideoObject
   thiếu `duration`. Nó chỉ soi cú pháp schema.org, không biết tài liệu Google.
   → **Trước commit:** luật **R7e** trong `seo-geo-verify.js` đối chiếu tài liệu Google
   (bản 08/09/2026) + chặn microdata/data-vocabulary quay lại.
   → **Sau deploy:** `node scripts/kiem-schema-live.js` (thêm `--all` = cả sitemap) chạy
   validator trên 1 URL/mẫu trang và so số khối JSON-LD sau render với file tĩnh.
   Rich Results Test không có API → đổi template thì dán tay URL đại diện.
   - Toạ độ `11.9542027, 108.4946325` lấy từ ghim trong link Maps của quán — đừng làm tròn.
   - `duration` đo từ hộp `mvhd` của mp4 (16s/16s/20s) — thay video thì đo lại. Khối
     `VIDEO_JSONLD` là **sửa tay**: chú thích cũ nhắc `scripts/sync-video-schema.js`
     nhưng file đó chưa từng có trong git.
   - **Google đã bỏ hẳn FAQ rich result từ 07/05/2026** (Rich Results Test cũng thôi
     nhận). Vẫn giữ FAQPage vì Google cho để lại và Bing/bot AI còn đọc — RRT không
     thấy FAQ là bình thường, đừng "sửa".
   - ⚠️ **aggregateRating 4,8/7.060 + 4 review là số của Google Maps.** Google ghi
     *"Don't aggregate reviews or ratings from other websites"*, và trang tự khai về
     chính quán thì không được hiện sao. **Sếp Tuấn chốt GIỮ NGUYÊN (13/09/2026)** —
     đừng hỏi lại, trừ khi Search Console báo Manual Action "spammy structured
     markup": khi đó gỡ phần này là việc đầu tiên.
   - Mục 201/202 (báo cáo Rich result, Manual Actions) chỉ xem được trong Search Console —
     máy này không vào được, nhưng GSC gửi mail cho chủ site. Rà Gmail 13/09/2026: 17 mail
     từ `sc-noreply@google.com` từ 22/03/2026, **0 mail Manual Action**; lỗi dữ liệu có cấu
     trúc duy nhất là "Trường trùng lặp FAQPage" (06/04/2026) — đúng thời bug #12 còn chèn
     schema bằng JS, nay mỗi trang 1 FAQPage và Google đã gỡ luôn báo cáo FAQ.

16. **Nội dung phải khớp nguồn nó dẫn, khớp chính nó, và khớp ảnh** (checklist #23 E-E-A-T, rà 13/09/2026).
   - 11 bài index ghi "đường sắt **răng cưa** Đà Lạt – Trại Mát", 2 bài gắn link Wikipedia làm
     nguồn. Wikipedia (vi + en) đặt các đoạn răng cưa ở quãng vượt đèo từ Sông Pha lên cao
     nguyên — tuyến gốc, đã ngừng khai thác. Đoạn 7 km còn chạy **không** phải răng cưa.
     Câu nói "tàu còn chạy" thì dẫn trang `Ga_Đà_Lạt`, không dẫn trang tuyến gốc.
   - 17 bài giới thiệu quán số 113 "cũng ngắm được tàu" ngay cạnh câu "quán **duy nhất** ngắm
     trọn 3 view" — tự phủ nhận chính mình. Đã gỡ mọi tuyên bố độc quyền (tiêu đề bài
     `nuong-bbq-ngam-xe-lua` đổi theo). Muốn nhấn thì dùng "hiếm có", "đặc biệt".
   - ⛔ **Sếp Tuấn cấm hẳn (13/09/2026): KHÔNG dùng chữ "duy nhất" hay "số một"** ở bất kỳ đâu —
     kể cả câu không tự xưng ("cách duy nhất", "tiêu chí số 1", "best-seller số 1", "#1 rated")
     và cả bài noindex. Viết lại câu, đừng lách bằng "độc nhất", "No.1", "top 1", "hạng 1".
   - **Alt ảnh đại diện tả chủ đề bài chứ không tả ảnh**: khay gà sống nhúng lẩu ghi "bò sườn gà
     nướng than hoa", ảnh bàn tiệc sinh nhật về đêm ghi "BBQ giữa rừng thông". Đã sửa 19 alt
     (17 trong `blog-data.js`, 2 override trong `blog-seo.js`). **Viết alt phải mở ảnh ra xem** —
     không máy canh nào bắt được lỗi này.
   - Toa tàu sát lan can trong `view-xe-lua-11b` / `view-xe-lua-20` (toa xám biển RAIL ROAD, ban
     đêm viền đèn xanh) **là tàu Đà Lạt – Trại Mát thật** — sếp Tuấn xác nhận 13/09/2026. Đừng
     nhầm với khu check-in đoàn tàu riêng của quán.
   - **Xóm Lèo (113 Huỳnh Tấn Phát) là quán cùng chủ.** 17 bài từng giới thiệu nó như quán hàng
     xóm để khách "so thử" mà không nói quan hệ. Sếp chốt 13/09/2026: mọi link sang xomleo.vn kèm
     chữ "quán cùng chủ". Chỉ nói trong câu chữ — **KHÔNG** khai alternateName/sameAs (hai hồ sơ
     Maps riêng, xem `docs/digital-pr-outreach.md`).
   - ~~Byline tác giả là người đồng chủ (13/09/2026)~~ → **21/10/2026 sếp bỏ tên người khỏi web**: gỡ 19 khối
     `author` trong `blog-seo.js` (bài ký "Đội ngũ Trạm Dừng Chill", schema author = Restaurant `#restaurant`),
     xoá trang tác giả, sửa 2 câu xưng "tôi (tên…)". **Đừng thêm lại tên người** vào web / bản dịch / llms.txt.
   - `dip/san-tau-da-lat.html` bỏ "Tips chuyên gia" + "thành công 100%" (chính trang ghi "không
     phải ai đến cũng thấy tàu"), thêm cảnh báo không bước xuống đường ray. Bài gia đình thêm
     một gạch đầu dòng về đường sắt cạnh lan can.
   → Máy canh: **R8k** (răng cưa) + **R8l** (cấm "duy nhất"/"số một" và câu tự xưng độc quyền;
   quét mọi trang kể cả noindex, alt/title/meta, JSON-LD, dữ liệu gốc) +
   **R8m** (link Xóm Lèo thiếu chữ "cùng chủ") trong `seo-geo-verify.js`.

17. **Bộ nén CSS tự làm hỏng `calc()`** (phát hiện 13/09/2026). `minifyCSS` trong
   `bundle-js.js` xoá dấu cách quanh `+` trên cả file (định nén bộ chọn `a + b`), biến
   `calc(16px + env(...))` → `calc(16px+env(...))` và `calc(50% + 20px)` → `calc(50%+20px)`:
   biểu thức hỏng, trình duyệt **lặng lẽ bỏ**, không lỗi nào hiện ra. Chạy thật trên production:
   chữ "Cuộn xuống" trên mobile bị căn GIỮA hero đè lên dòng mô tả (có `env()` nên thành "unset"
   luôn cả `bottom:30px` gốc) và nhảy 365px khi CSS async về; nút "ảnh tiếp" của lightbox mobile
   mất vị trí. `css/style.css` gốc viết đúng nên đọc nguồn không bao giờ thấy — chỉ lộ ở file nén.
   → Nay cất nội dung trong ngoặc tròn trước khi bỏ dấu cách. Dấu giữ chỗ viết bằng chuỗi escape
   `\u0001` — ⚠️ **đừng dán ký tự điều khiển thật vào file**: chỉ 1 byte NUL là git coi cả
   `bundle-js.js` là nhị phân, diff thành "Binary files differ" (đã dính lúc sửa).
   → Máy canh **R8n**: mọi `calc/min/max/clamp` trong `dist/*.css` phải có dấu cách quanh `+ −`.

18. **Dòng đánh giá hero tự xuống hàng khác nhau giữa phông lót và phông thật** (13/09/2026) →
   `.hero-content` xô **0,013 mọi lượt tải** trên mobile. Ở khung ~412px ô chữ còn ~272px, chuỗi
   "4.8/5 · 7.060 đánh giá Google · 13M+ views viral" đo bằng Inter thật ~282px (2 dòng), Arial lót
   vừa 1 dòng → phông về là `.hero-trust` cao 35 → 54px. Sửa: ≤480px ép đúng 2 dòng bằng
   `.trust-line{display:block}` (sửa cả `CRIT-MOBILE`). `kiem-phong-lot.js` nay kiểm thêm 2 dòng này
   với ô hẹp nhất 196px — trước đó chỉ kiểm H1, địa chỉ, mô tả nên lọt.
   Đo bằng Chrome DevTools Protocol (layout-shift sources, script ở scratchpad, không vào repo):
   CLS 0,024–0,031 → **0,0005–0,0007** sau khi sửa cả #17 lẫn #18, kể cả khi giữ CSS lại 4 giây.
   ⚠️ **Đừng sửa theo một lượt PageSpeed đơn lẻ.** Lượt 13/09 16:21 báo CLS 0,287, nhưng 6 lượt đo
   khác (Lighthouse 13.4.1 cục bộ, bóp mạng thật, CDP giữ CSS) đều ≤ 0,031. Cùng lượt đó có ~90
   request `pubads.g.doubleclick.net/gampad/ads` + `playstream.media` mà site không hề gọi (HTML live
   trùng git từng byte, lượt đo cục bộ không có) → lượt đo bị nhiễu.

19. **Hiệu ứng mờ dần trên tên quán kéo LCP mobile muộn cả mấy giây** (13/09/2026). `<h1 class="hero-title">`
   từng mang `animate-fade-up delay-1` (bắt đầu `opacity:0`). Chrome không tính phần tử trong suốt là ứng
   viên LCP, mà khung hình ĐẦU của animation phải chờ main thread chạy xong JS lúc tải trang — độ trễ
   khai 0,04s không nói lên gì. Đo CDP (412px, CPU 4×, 4G chậm, 3 lượt lấy trung vị): FCP ~3,6s nhưng
   LCP 7,97s; bỏ lớp đó khỏi riêng h1 → LCP 4,63s (bỏ cả hero → 4,22s). Phông Dancing Script về lúc
   ~2,0s nên KHÔNG phải thủ phạm dù chữ thật rộng hơn phông lót.
   → Tên quán nay hiện ngay; địa chỉ/mô tả/nút/dòng đánh giá vẫn mờ dần. **Đừng gắn lại
   `animate-fade-up` cho phần tử LCP** (kiểm phần tử LCP bằng PageSpeed trước khi thêm hiệu ứng vào hero).
   ⚠️ Lighthouse chạy trên máy làm việc KHÔNG dùng để chấm điểm được (TBT 2,7–12s so với 290ms của
   PageSpeed, kể cả bật GPU) — chỉ dùng so trước/sau cùng điều kiện; điểm thật phải lấy từ pagespeed.web.dev.
   ⚠️ LCP trên PageSpeed (2,4s) cao hơn FCP (1,8s) là **LCP mô phỏng**: Chrome thật đo LCP = FCP ngay cả
   khi giữ phông Dancing Script lại 3s (đo CDP 13/09). Lighthouse cộng mọi request bắt đầu trước khung
   hình đầu vào LCP chứ không vào FCP — đừng săn "font swap" cho khoảng chênh này.

20. **Giờ bật pixel ở đường hẹn giờ: tải xong + 6 giây** (sếp Tuấn duyệt 13/09/2026). Hai lượt PageSpeed
   mobile cùng ngày, JS lúc tải không đổi: TBT 290ms rồi 840ms (24 → 10/30 điểm). Lighthouse ngừng ghi
   ~1s sau khi mạng + CPU yên — sát mốc load + 2,5s cũ, nên pixel lúc lọt vào cửa sổ đo lúc không.
   Nay `HOAN_SAU_LOAD = 6000` trong `js/lazy-tracking.js`. **Đừng kéo về 2,5s** "cho đỡ mất PageView":
   khách chạm/cuộn vẫn bật ngay (bug #9), chỉ mất PageView người rời trang trong 2,5–6s mà không tương tác.
   Cùng đợt: `initHeroParticles` (js/hero.js) đọc `window.innerWidth` lúc DOMContentLoaded gây "buộc chỉnh
   lại luồng" 112ms → đổi sang `matchMedia` + hoãn tạo hạt tới lúc rảnh.
   TikTok tự bắt click (INP 66–108ms/cú chạm): sếp chọn **để sau** (13/09/2026).

21. **CSS tải async kích ~280 transition cùng lúc** (PageSpeed mobile "100 phần tử ảnh động không được ghép",
   13/09/2026). 5 trang nạp `dist/style.min.css` kiểu `media="print" onload` (index/menu/blog/duong-di/tac-gia).
   Lúc CSS về, 30 rule `transition: all` (thẻ ưu đãi, link nav, thẻ trải nghiệm…) TRƯỢT từ giá trị lúc chưa có
   CSS (padding 0, viền 0, cỡ chữ mặc định) sang giá trị thật trong 0,3–0,4s — padding/viền/cỡ chữ đổi từng
   khung hình = tính lại bố cục liên tục. Đo CDP (`plans/cong-cu-do-hieu-nang/do-animation.js`): 354 animation,
   281 không ghép lớp.
   → Mỗi trang đó có `<style id="chan-transition">` tắt transition khi `<html>` chưa có class `tdc-css`, và
   `onload` của link gắn `tdc-css` sau **2 khung hình** (khung 1 áp CSS mới với transition đang tắt, khung 2
   mới bật lại — bật cùng khung là transition vẫn chạy). Sau sửa: 63 animation, PageSpeed đếm **0**.
   Còn lại là `.reveal` (opacity/transform, ghép lớp được) — đúng chủ đích.
   ⚠️ **Thêm trang mới nạp CSS async thì chép cả khối chặn lẫn onload** — luật **R8o** chặn thiếu.
   Trang nạp CSS đồng bộ (bài blog, trang dịp) không dính vì CSS áp trước lần tính style đầu tiên.
22. **FAB + nút lên-đầu-trang từng dời bằng `bottom` khi thanh đặt bàn dính đáy hiện/ẩn** → mỗi khung hình
   của cú trượt là một layout shift lúc khách CUỘN (PageSpeed không cuộn nên không bao giờ thấy). Đo CDP khi
   thao tác: 0,0134 → **0,0010**. Nay dùng thuộc tính `translate` (tách khỏi `transform` nên không đè
   translateY ẩn/hiện của FAB). Luật R8o cũng chặn rule `sticky-bar-active` nào còn khai `bottom`.
   ⚠️ CrUX CLS 0,06 (13/09/2026) là trung bình 28 ngày — còn gồm các ngày trước bản sửa #17/#18 (lab lúc đó
   0,287). Cuộn hết trang chủ bằng CDP sau sửa chỉ ra 0,0006; con số CrUX tự giảm dần, đừng săn thêm.
23. **Ảnh gallery: WebP 480/800/1200 + srcset** (13/09/2026). 6 ảnh `gallery-*.jpg` 105–294 KB chỉ có bản
   JPG 1200px, điện thoại hiện ~372px. Bản 800px (Moto G của PageSpeed chọn) tổng 326 KB so với 1.039 KB JPG.
   - Sinh ảnh: `node scripts/tao-anh-webp.js` (cần `npm install --save-dev sharp`, chạy tay khi thay ảnh).
     **Giữ JPG gốc**: og:image và `<noscript>` vẫn dùng.
   - index.html: 10 thẻ lazy mang `data-srcset` + `sizes`; `js/gallery.js` gắn srcset TRƯỚC src. `sizes` đo
     bằng `do-co-anh.js` và **tính cả `object-fit: cover`** — ô cao hẹp (gallery-tall, khối Câu chuyện) phải
     tải ảnh rộng hơn chính ô. Đổi lưới gallery trong CSS thì đo lại sizes.
   - 4 trang dịp: preload + nền hero dùng `-1200.webp` (nền phủ theo chiều cao nên mobile cần ~1.500px thật).
   - Luật **R8p**: thẻ srcset nào cũng phải có `sizes`, ảnh gallery lazy không được quay về JPG.
   - Cùng đợt: `js/lazy-tracking.js` giờ được nén ra **`dist/lazy-tracking.min.js`** (PageSpeed "Rút gọn
     JavaScript" 3,3 KiB) — **sửa file nguồn trong `js/` rồi build**, mọi trang + template blog nạp bản dist.
     `scroll-ui.js` hoãn lần `onScroll()` đầu qua một khung hình (hết "buộc chỉnh lại luồng" ở offsetTop).
24. **TBT mobile nhảy 130 ↔ 300+ms với cùng một code = 3 lần tính bố cục toàn trang** (13/09/2026, PageSpeed
   ra 98 rồi 93–95 mà code không đổi phần tải trang). Trace Lighthouse: ba tác vụ dài lúc tải đều là Layout
   ~1.350–1.430 phần tử — vẽ đầu (trước FCP) · `style.min.css` async về · phông Inter/Playfair về. CSS và phông
   về sát nhau thì gộp một lần (lượt điểm cao), lệch nhau thì TBT tính hai lần.
   ⚠️ Lighthouse gắn tác vụ thứ ba cho `lazy-tracking.min.js` chỉ vì trùng nhịp sự kiện `load` — bên trong KHÔNG
   có pixel (không request nào tới tiktok/facebook/clarity trong lượt đo), đừng săn nhầm.
   → Làm nhẹ mỗi lần dựng chữ: `html,button,input,select,textarea{text-rendering:optimizeSpeed;font-kerning:none;
   font-variant-ligatures:none}` trong `style.css` VÀ ở đầu critical CSS của 6 trang (mốc `CHU-NHANH`: index/menu/
   blog/404/duong-di/tac-gia). Lighthouse 13.4.1 cục bộ, 2 đợt × 3 lượt: Style&Layout −18…−26%, TBT −24/−25%,
   FCP/LCP không đổi; ảnh chụp logo Dancing Script vẫn nối nét. `kiem-phong-lot.js` vẫn khớp số dòng (bảng hmtx
   nó đọc vốn không tính kerning). Máy canh **R8q**. Nút/ô nhập khai riêng vì trình duyệt đặt `font:` viết tắt
   cho chúng, kerning bật lại thay vì kế thừa từ `html`.
   - **Phông tĩnh đủ mọi độ đậm — ĐÃ ĐO, LOẠI**: TBT −43% nhưng trang dùng đủ 5 độ đậm Inter + 4 Playfair nên tải
     21 file/210 KB thay vì 8 file/115 KB → FCP +450ms, LCP +530ms. Chi tiết memory `tbt-mobile-layout-phong-bien-thien`.
   - **Khai `@font-face` Inter/Playfair ngay trong HTML (để phông tải từ lúc vẽ đầu, mong gộp 2 lần tính bố cục)
     — ĐÃ ĐO 14/09/2026, LOẠI**: phông bắt đầu tải lúc 230ms thay vì 1.094ms nhưng không gộp được, TBT 1.270 →
     1.961ms, FCP +150ms, LCP +380ms. Đừng chuyển @font-face vào critical CSS.
   - Đo A/B khi PageSpeed API hết lượt (429, hạn mức ngày reset ~15h giờ VN): Lighthouse trong
     `npm-cache/_npx/5390d7d89c0de19d` + bản sao `git worktree` của commit cũ phục vụ ở cổng khác, chạy xen kẽ
     3 lượt, so trung vị. Điểm tuyệt đối trên máy này thấp hơn PageSpeed nhiều — chỉ dùng để so trước/sau.
25. **Cùng một dữ kiện, mỗi trang ghi một kiểu — AI trích đoạn nào thì trả lời khách theo đoạn đó** (checklist #25
   Content AEO, rà 14/09/2026 trên 27 URL index + dữ liệu blog noindex). Câu chuẩn để viết bài mới:
   - **Tết CÓ phụ thu 10% từ Mùng 2 đến Mùng 8 Âm lịch** (sếp Tuấn chốt 14/09/2026); không phụ thu Valentine, đêm 24/12,
     bàn view. Trước đó `facts.json` (bản 31/07) + 4 trang dịp + llms.txt ghi "giữ nguyên giá kể cả Tết", còn 5 bài blog
     ghi 10% — **bên sai là facts.json**. Menu in 26 trang không in dòng phụ thu nào, đừng lấy nó làm bằng chứng.
   - **"Xác nhận qua Zalo trong 15 phút" chỉ trong giờ mở cửa 15:00–23:00** (sếp chốt 14/09); đặt ngoài giờ thì quán
     xác nhận khi mở cửa. Câu đầy đủ phải kèm điều kiện; nhãn ngắn dưới 45 ký tự (thanh sticky) được miễn. Chữ quanh form và
     sau khi gửi form viết theo #61 (khách nhắn trước, quán trả lời trong 15 phút).
   - **15:00 là giờ MỞ CỬA, không phải hoàng hôn. Hoàng hôn từ khoảng 16:30** (sếp Tuấn xác nhận 14/09/2026). Lượt sửa đầu
     em dùng giờ mặt trời lặn tự tính theo toạ độ (17:18–18:15, NOAA) — sếp sửa lại vì số đó không trừ đồi phía tây che nắng.
     **Đừng đưa giờ lặn tự tính lên web.** Câu "quán cùng khu mở 16–17h nên bỏ lỡ hoàng hôn" (so sánh không nguồn) đã gỡ.
   - **Tàu: CHỈ ghi khung "chạy qua quán trong khung 16:30 – 21:25"** (sếp chốt 14/09/2026). KHÔNG ghi giờ từng chuyến
     (16:30·17:15·18:35·19:20·20:40·21:25), không ghi điều kiện T6–CN / "không cố định", không ghi bảng giờ rời ga DL1–DL14,
     không ghi "tàu từ ga tới quán 20–25 phút". Trước đó mỗi nơi ghi một lịch khác: trang chủ "cứ một tiếng một chuyến",
     llms.txt 14:30/15:30/16:30/17:30, bài EN 2:30–5:30 PM, bài nhà lồng "~17:30–18:30", 30 bài noindex "tàu khoảng 18h".
     Trang săn tàu nay chỉ còn 3 mốc: tàu 16:30–21:25 · hoàng hôn từ ~16:30 · nhà lồng lên đèn từ ~18:30.
     Widget tàu ở trang chủ giữ nguyên HTML (3 ô), chỉ đổi chữ trong translations.js.
   - Cách ghi số: "7.060 lượt đánh giá / 5 sao" → 4.8/5 · "13 triệu người" → lượt xem + link video · "rated by 7,060
     guests" → reviews · "Hơn 80 món" lẫn "hơn 70 món" → hơn 70 · mục Câu chuyện "10K+ / 50+ món signature / 100%" →
     "4.8/5 Google Maps · 70+ món trên menu · 15–23h" (sếp duyệt; "Năm thành lập 2022" CHƯA ai xác nhận). Bản EN trang
     chủ còn "6,500+ verified reviews" vì mẫu của `normalize-review-count.js` chỉ bắt "N reviews" đứng liền nhau.
   - Số đánh giá nay kèm **"(số đọc ngày 04/09/2026)" / "(as of 4 Sep 2026)"**; `facts.json` có `ngayDocSoDanhGia`.
     → **Đổi số review: `node scripts/normalize-review-count.js <số> <YYYY-MM-DD>`** (tham số ngày thêm 14/09) rồi sửa facts.json.
   - Tên món 209K thống nhất **"Bò Kobe Nướng Tảng Phô Mai Trứng Muối"** (bản Okachi 229K) — blog từng gọi "Bò Tảng…" 26 chỗ.
   - Bài "mùa nào đẹp": nhiệt độ tự nghĩ ("TB 18–25°C", "T12 lạnh nhất") → số trung bình bảng khí hậu Wikipedia (nguồn
     Địa chí Đà Lạt): **đêm lạnh nhất là tháng 1 (11,3°C)**, mưa nhiều nhất tháng 9. Trích VnExpress (24/9/2022) và Tuổi Trẻ
     (7/11/2023) nay có link → whitelist R8d thêm `vnexpress.net`, `tuoitre.vn`.
   - Bài "bao nhiêu tiền": bảng chi phí nhóm lệch giá menu (1 bò + 1–2 heo/gà + 1 hải sản + lẩu gà lá é = 720–990K →
     180–250K/người chia 4, không phải 150–220K); gỡ mẹo "mang theo nước" vì menu in ghi không nhận đồ ăn/uống mang vào.
     "Nhóm 4 người 380K–1,2M" là mức chi × 4, không phải số đo → viết "nhân lên là", đừng viết "thường hết".
   - Bài EN train-view ghi "French-built **cog (rack) railway**" — lọt R8k vì regex cũ chỉ bắt "rack rail" liền nhau.
   - Setup miễn phí luôn đi kèm "cọc 200.000đ, hoàn lại sau khi ăn"; "nhân viên trông giúp bé" → "phụ để mắt tới bé, ba
     mẹ vẫn là người trông" (quán sát đường ray đang chạy tàu).
   → Máy canh: **R8r** (10 kiểu câu sai đã gặp, gồm cả giờ từng chuyến tàu và giờ lặn tự tính; quét mọi trang + bản dịch
   + llms.txt + dữ liệu blog) + **R8s** (câu hứa
   15 phút phải có "giờ mở cửa"; ngày đọc số phải khớp facts.json). R8k vá thêm "cog (rack)".
   ⚠️ **Chưa sửa, chờ sếp** (chi tiết memory `aeo-ra-soat-2026-09`): set menu / xe limousine / sân khấu ở team-building;
   quy mô đoàn; số marketing chưa nguồn trong dip/; review "Trần Thị Hương" không truy được; tiêu đề tự xưng "nhất/best";
   lộ trình bằng chữ cho trang đường đi.
   Công cụ rà (gitignore, `plans/cong-cu-aeo/`): `tach-chu.js` tách chữ hiển thị các URL sitemap · `quet.js` liệt kê số
   liệu / câu mơ hồ / heading · `hoang-hon.js` giờ mặt trời lặn. ⚠️ `data/blog-seo.js` là object JS (khoá ngoài không ngoặc
   kép) — đừng `JSON.parse`; đọc bằng `vm`, thay chuỗi thì mã hoá `JSON.stringify(s).slice(1,-1)` là khớp từng byte.

26. **"Buộc chỉnh lại luồng" chỉ lộ khi mạng chậm — và KHÔNG được đo bố cục lúc tải trang** (14/09/2026). PageSpeed báo
   "[chưa được phân bổ] 58ms" trong khi Lighthouse cục bộ báo ĐẠT: trên localhost CSS/phông về tức thì nên không bao giờ
   trùng lúc JS đọc số đo. Ghi trace có bóp 4G chậm (`do-trace.js` với `LUU=`) rồi chấm bằng CHÍNH trace_engine của
   Lighthouse (`plans/cong-cu-do-hieu-nang/cham-reflow.mjs`) thì ra 30–43ms, đủ tên: `checkScroll` (fab-contact, đo
   scrollHeight "trang ngắn") 13–25ms · `updateProgress` (i18n, scrollHeight) 7–8ms · `handleScroll` (sticky, pageYOffset)
   4–9ms · `onScroll` (scroll-ui) 1–2ms. Cả bốn là "lần gọi đầu lúc tải" đã từng hoãn xuống requestIdleCallback /
   rAF+setTimeout — **hoãn không đủ**: idle vẫn rơi đúng lúc CSS async hoặc phông vừa làm bẩn bố cục.
   → Bỏ hẳn lần gọi đầu ở cả bốn. Ở đầu trang trạng thái mặc định đã đúng (FAB/nút lên đầu/thanh đặt bàn ẩn, tiến độ 0%,
   link "Trang chủ" có sẵn `active` trong HTML). Tải lại giữa trang hay mở bằng `#neo` thì trình duyệt khôi phục vị trí và
   **bắn sự kiện `scroll`** → bộ nghe tự cập nhật (đã kiểm `do-trang-thai.js`: 5 trang × đầu trang / cuộn / tải lại / #neo).
   "Trang ngắn" của FAB lấy từ `ResizeObserver(document.body)` — kích thước có sẵn sau bước bố cục, không ép gì.
   Sau sửa: 3 trace 4G chậm đều **0 lần**. ⚠️ **Đừng thêm lại "cập nhật trạng thái lúc tải" bằng cách đọc
   scrollY/offsetTop/scrollHeight**, kể cả trong requestIdleCallback — dùng sự kiện, IntersectionObserver, ResizeObserver.
   Cùng đợt: `detectCurrentPage()` không biết `/tac-gia/` nên trang tác giả chạy `initScrollUI` của trang chủ và cuộn về
   đầu là nav mất nền đặc → `scroll-ui.js` không bao giờ gỡ `scrolled` khỏi nav đã mang sẵn class đó trong HTML.
27. **Phông tự chứa mang vân tay `?v=`** (14/09/2026) — điều kiện bắt buộc trước khi cho trình duyệt giữ bộ nhớ đệm dài
   (Google đòi ≥ 30 ngày cho font/ảnh/script/style; GitHub Pages ép 10 phút, muốn đổi phải đặt Cloudflare phía trước).
   `cat-phong.js` viết lại 8 file phông mỗi khi bộ ký tự site đổi mà tên file giữ nguyên → không vân tay thì khách cũ
   giữ bản thiếu glyph. Hàm dùng chung `ganVanTayPhong()` trong `scripts/van-tay.js`, gọi ở 3 nơi:
   `toi-uu-tai-trang.js` (bước 0: `dist/*.css` TRƯỚC khi băm CSS · bước 4: thẻ preload + @font-face inline của mọi
   trang tĩnh) · `generate-blog-pages.js` (preload trong 141 bài) · `bundle-js.js` chạy lại toi-uu + cap-nhat-sw SAU
   `cat-phong.js` (phông vừa đổi thì vân tay CSS/sw.js phải đổi theo).
   ⚠️ Preload và `url()` trong CSS **phải cùng `?v=`** — lệch là trình duyệt coi hai URL khác nhau, tải phông hai lần.
   Máy canh **R8t** (602 chỗ gọi). `css/style.css` gốc KHÔNG mang `?v=` (chỉ bản `dist/`); template bài cũng không.
28. **Trang con tải CSS nền mà critical CSS chỉ có phông lót + nav → cả trang xếp lại lúc CSS về** (14/09/2026).
   Lighthouse mobile rà 8 loại trang: blog.html CLS 0,931, menu 0,564, đường đi 0,262 — trang chủ không dính vì critical
   CSS đầy đủ. CDP 4G chậm trên site thật: cú lớn nhất đúng lúc CSS áp (logo 175×77 → 136×36, menu mobile đang hiện bị
   ẩn, hero bị đẩy ~100px). → **menu / blog / đường đi / tác giả nay nạp `style.min.css` ĐỒNG BỘ** như trang dịp và bài
   blog (vốn ≤ 0,03); gỡ luôn khối `chan-transition` ở 4 trang đó (thiếu `onload` gắn `tdc-css` thì transition tắt vĩnh
   viễn). R8o giờ chỉ còn canh trang chủ. **Trang mới: CSS đồng bộ, trừ khi viết critical CSS đầy đủ như trang chủ.**
   Cùng đợt, 3 lỗi dời chỗ khi ĐỔI PHÔNG (không liên quan CSS nền):
   - `.menu-hero::before`, `.blog-hero::before`, `.menu-cta::before` là lớp phủ 200% đặt `top/left: -50%` — `top` % tính theo
     chiều cao khối cha, phông về làm hero cao/thấp vài px là cả lớp khổng lồ "dời chỗ": CLS 0,30 riêng menu. Nay `inset: 0`
     + quy đổi tâm/bán kính gradient cho y hệt. ⚠️ **Lớp phủ trang trí dùng `inset: 0`, đừng định vị âm theo %.**
   - Đường đi: tiêu đề "Đến Quán Trạm Dừng Chill" lúc 1 dòng lúc 2 dòng vì Playfair Latin và Playfair tiếng Việt về lệch giờ
     (chữ trộn phông hẹp đi) → 2 cú 0,023 ngược chiều. ≤ 520px ép 2 dòng bằng `.dong-h1{display:block}`.
   - Bài blog: script thanh tiến độ đọc gọi `measure()` (offsetTop) ngay lúc dựng trang = 419ms "buộc chỉnh lại luồng"
     → đo ở lần cuộn đầu (xem #26).
   - Trang dịp: `site-config.js` + `booking.js` thêm `defer` (script inline chỉ dùng SITE_CONFIG lúc gửi form).
   - blog.html: `.blog-grid` + `#blogFilters` là div RỖNG, `blog-renderer.js` đổ 18 card vào SAU lần vẽ đầu → `.blog-cta`
     đang trong tầm nhìn bị đẩy ~12.000px (Lighthouse 0,103; CDP không thấy vì JS kịp chạy trước lần vẽ đầu). Nay
     `@media (scripting: enabled){.blog-grid:empty{min-height:120vh}}` — chỉ khi có JS, tắt JS thì không thành khoảng trắng.
     ⚠️ **Nội dung do JS vẽ sau lần vẽ đầu phải có chỗ giữ sẵn**, không thì phần tử bên dưới trong tầm nhìn bị đẩy.
   Sau sửa, CDP 4G chậm: blog 0,0004 · menu / đường đi / tác giả / bài blog / trang dịp đều 0. ~~Lighthouse cục bộ từng ra
   menu 0,193 một lượt … không sửa mò~~ → **0,193 là lỗi THẬT, tìm ra ở #29** (h1 menu đổi số dòng khi phông về).
   Còn lại KHÔNG tính điểm, chưa làm: ảnh card blog thiếu cỡ ~650px (điện thoại 1,75× phải tải 800w). Bìa menu: xong ở #29.
29. **Trang menu: ảnh bìa đúng cỡ · lưới ảnh không tải trước JS · h1 hero không đổi số dòng khi phông về** (14/09/2026).
   PageSpeed menu 93: LCP 3,0s là ảnh bìa bản 1000w 227 KB (hiện 630px), "buộc chỉnh lại luồng" `menu.min.js:425`, ảnh trang 2
   tải sớm. Công cụ đo nằm ở `plans/cong-cu-do-hieu-nang/` (gitignore).
   - **Buộc chỉnh lại luồng:** dòng 425 bản live là `img.height / img.width` lúc dựng mục lục — thuộc tính DOM đó là cỡ ĐANG
     HIỂN THỊ, đọc là ép bố cục. Đổi sang đọc thuộc tính `width`/`height` trong HTML thì lần ép dời sang `syncLayout()` đọc
     `window.innerWidth` (Lighthouse 35–429ms). Nay hỏi `matchMedia('(min-width: 900px)')` — không ép bố cục.
     ⚠️ **Đừng đọc `innerWidth`/`innerHeight` lúc dựng giao diện**, dùng `matchMedia` (giống hero.js ở #20).
   - **Cỡ ảnh:** thêm **640w** vào `MENU_PAGE_SIZES` + viết `sizes` theo bề rộng THẬT của trang sách (`do-rong-sach.js`, 10 cỡ
     máy). Máy 412px × 1,75 hiện trang rộng 360px CSS = 630px thật → nay chọn 640w (bìa **92 KB** sau nén 62, trước 227 KB). Không lấy
     720: Lighthouse chỉ bỏ qua ảnh có srcset khi phần thừa < 12 KB (`BYTE_SAVINGS_THRESHOLD_RESPONSIVE_BREAKPOINTS`), 720 ở cỡ
     đó còn thừa ~32 KB. `sizes` cũ `92vw` khai dư 5% nên có 640 trình duyệt vẫn chọn bản to hơn. Chrome hiểu `min()` trong
     `sizes`; trình duyệt không hiểu thì bỏ mục đó, rơi xuống mục sau (ảnh to hơn, không vỡ).
     ⚠️ Đổi CSS kích thước sách (`.flipbook-book`, `.container`, khung `.flipbook-viewport`) → đo lại rồi sửa chuỗi `sizes` trong
     `generate-menu-flipbook.js`. Ảnh xem trước ở trang chủ cũng viết lại `sizes` (lưới 2/4 cột).
     Đúng cỡ rồi Lighthouse vẫn báo bìa "phí 18 KB" — lần này là mục **nén/AVIF**: báo khi ảnh tốn > 1/6 byte mỗi điểm ảnh
     (`TARGET_BYTES_PER_PIXEL_AVIF`), mà ảnh nhỏ giữ chi tiết dày hơn nên bản 560/640 ở chất lượng 76 tốn ~0,20. Nay
     `QUALITY_THEO_CO = { 560: 62, 640: 62 }` trong `tao-anh-menu.js` (bìa 0,162); soi vùng chữ phóng 2× không thấy khác.
     1000/1600 giữ 76 (retina + phóng to đọc chữ).
   - **Tải trước trang kế** lúc dựng sách hoãn tới `load` — trước đó ảnh trang 2 giành băng thông với ảnh bìa (phần tử LCP).
   - **Lưới 26 ảnh hiện ra trước khi JS dựng sách:** CSS đồng bộ (#28) nên trình duyệt có thể tính bố cục cho lưới trước khi
     `menu.min.js` (defer) chạy — một lần là đủ để mọi ảnh `loading="lazy"` trong tầm tải trước bị tải: Lighthouse bắt được
     3–15 trang (0,4–1,9 MB) giành băng thông với bìa. Nay `@media (scripting: enabled)` ẩn lưới khi chưa `is-ready` + giữ chỗ
     `min-height` xấp xỉ sách + thanh điều khiển (lệch ≤ ~40px ở 10 cỡ máy). Tắt JS thì lưới vẫn hiện; ảnh bìa `eager` vẫn tải
     sớm dù nằm trong khối `display:none`. CDP 4G chậm, giữ menu.min.js thêm 2,5s: chỉ còn bìa + trang 2 (sau load).
   - **h1 hero đổi số dòng khi phông về** — thủ phạm của lượt 0,193: "Menu Quán Nướng Đà Lạt" ở màn 410–420px bằng phông lót
     (Georgia co giãn) vừa 1 dòng, bằng Playfair thật thì 2 → cả hero bị đẩy 42px. Chỉ lộ khi phông về SAU lần vẽ đầu (mạng
     chậm), nên lượt PageSpeed phông về kịp đo 0. Rà bằng `so-dong-phong.js` (so chiều cao mọi phần tử chữ: chặn woff2 ↔ cho
     tải, 8 trang × 11 cỡ) + `do-dong-h1.js` (quét 300–900px từng 2px ra đúng dải lệch). Lệch h1: menu 410–420 · blog.html
     314–332 · dịp cầu hôn 360–374 · săn tàu 418 · sinh nhật 406–420 (trúng 412 của PageSpeed) · team building 534–542.
     → `<br class="ngat-h1 ngat-h1-N">` chỉ hiện khi màn ≤ N px (N = chỗ cả hai phông vừa + ~3%, rule trong `style.css`).
     Sau sửa: 6 trang khớp số dòng ở mọi bề rộng ≥ 320px.
     ⚠️ **Dùng `<br>`, KHÔNG dùng span `display:block`** trong `<em>` trang dịp: `em` tô chữ gradient bằng `background-clip:text`,
     chen khối block vào inline là chữ mất nền → trong suốt.
     ⚠️ **Đổi chữ hay cỡ chữ h1 hero của 6 trang này → chạy `do-dong-h1.js` đo lại N.** Trang chủ không nằm trong đợt này
     (h1 có cấu trúc riêng, mô hình không khớp — đã có `kiem-phong-lot.js` lo).
   - **Đoạn văn dài xuống dòng lệch vài chữ khi Inter về — ngắt dòng không chữa được** (menu 320/375/412/430/600px, đường đi
     390/480, dịp cầu hôn 375–430). Ô chữ giữ nguyên chiều cao nhưng chữ chạy lại bên trong vẫn tính là dời chỗ: sau khi sửa h1,
     menu ở 412px vẫn **CLS 0,104** cả 2 lượt Lighthouse, thủ phạm duy nhất `p.menu-hero-desc` (đoạn "Quán mở ngoài trời…", link
     trong đoạn nhảy dòng). Gốc: phông chỉ được phát hiện SAU khi CSS tải + tính bố cục, tức ngay trước lần vẽ đầu → gần như
     luôn đổi phông sau khi đã vẽ, kể cả localhost.
     → **Preload đủ phông màn đầu** (Inter + Playfair thẳng/nghiêng, cộng Dancing Script sẵn có = đủ 8 file 109 KB). Trang
     vốn tải đủ 8 file này, preload chỉ cho tải SỚM chứ không thêm byte. A/B trên bản sao trang menu, Lighthouse 2 lượt/bản:
     - gốc: CLS 0,104 / 0,104 · FCP 2.827 / 2.855 · LCP 4.477 / 4.355ms
     - chỉ Inter: CLS 0 / 0 · FCP 2.978 / 2.555 · LCP 4.478 / 4.355ms
     - đủ phông: CLS 0 / 0 · FCP 2.459 / 1.804 · LCP 4.290 / 4.285ms · "CSS chặn hiển thị" 490–740 → 150–200ms
     CDP 4G chậm: gốc CLS 0,1044 · FCP 4.328 → đủ phông CLS 0 · FCP 3.336. LCP trang menu là CHỮ (hero cao ~1.100px ở 412px,
     sách nằm dưới màn đầu) nên phông về sớm chỉ có lợi.
     Áp cho **menu · blog.html · đường đi · 404** — LCP đều là chữ; file preload đúng những file trang dùng, đo bằng
     `phong-dung-that.js` (404 không dùng Playfair nghiêng). **KHÔNG áp** cho tác giả / trang dịp / bài blog: LCP là ẢNH (preload
     phông giành băng thông với ảnh như bug #5), CLS 4G chậm ở 412px vốn ≤ 0,0004, trang dịp + bài blog đã preload Inter từ trước.
     ⚠️ Preload phải cùng `?v=` với `@font-face` trong CSS (R8t canh) — lệch là trình duyệt tải phông hai lần.
   - **Lighthouse cục bộ có lượt báo bìa "phí 63–82 KB" dù ảnh đúng cỡ** — lỗi ĐO, không phải trang: trace thiếu
     `metadata.hostDPR` thì `ImagePaintingHandler.finalize` của trace_engine bỏ bước quy đổi DPR, coi ảnh hiện 360×510 thay vì
     630×892. Gặp ở cả bản gốc lẫn bản preload. PageSpeed của sếp vẫn quy đổi đúng (từng báo "hiển thị 630x892").
   - **Đường đi: iframe YouTube + Google Maps chỉ gắn `src` khi khách cuộn gần.** Sau khi thêm preload, Lighthouse ra FCP 6,75s
     lượt này, 1,69s lượt khác (bản gốc 4,8–5,0s cả 2 lượt): hai khung có `loading="lazy"` nhưng nằm ngay dưới hero, trong tầm
     Chrome tải trước, nên ~700 KB script YouTube/Maps có lượt bắt đầu TRƯỚC lần vẽ đầu và Lighthouse cộng cả vào mô phỏng 4G.
     Nay `data-src`, chờ mốc `first-contentful-paint` (PerformanceObserver) rồi mới IntersectionObserver (rootMargin 300px) gắn
     `src`; tắt JS thì có bản `<noscript>`. ⚠️ IntersectionObserver MỘT MÌNH vẫn gọi lại trước FCP (desktop 1350px: request iframe
     520ms, FCP 672ms), chờ `load` cũng không được (Lighthouse: load 273ms, FCP 2.393ms). Kiểm bằng `kiem-iframe-hoan.js`.
     ⚠️ **Nhúng iframe bên thứ ba (YouTube, Maps, TikTok…) gần màn đầu thì làm kiểu này** — `loading="lazy"` một mình không đủ.

30. **Điều hướng & UX — checklist #18 mục 144–153** (rà 14/09/2026, đo bằng Chrome 412px + máy canh). Đạt sẵn, đừng làm lại:
   nav 7 mục đều là `<a href>` thật; trang đang đứng có `active` + `aria-current` (đậm + gạch chân, không chỉ màu); breadcrumb
   ở mọi trang con; blog có tìm kiếm + lọc + khối "không tìm thấy" + nút xoá lọc + trạng thái lọc trong URL (sửa 08/09); 404 có lối về.
   Đã sửa:
   - **Nhãn "Thực đơn"**: nav tĩnh, noscript nav, breadcrumb + schema trang menu, 141 bài và 404 đều ghi "Thực đơn", riêng
     `translations.js` ghi `nav.menu: 'Menu'` → JS đổi chữ ngay sau khi tải (bug #0), footer sinh từ bản dịch cũng lệch.
     Nay vi = "Thực đơn", en giữ "Menu".
   - **27 đường dẫn trần trong FAQ blog** (`data/blog-seo.js`): "Xem thực đơn tại ../menu.html", "form trên website
     (../index.html#booking)" hiện nguyên tên file mà bấm không được → link có nhãn. `faqSchemaBlock()` nay bỏ thẻ HTML khỏi
     `acceptedAnswer.text` (giống FAQPage trang chủ).
   - **Menu mobile 404 mất 2 mục đầu**: `.navbar` có `backdrop-filter` nên thành khung chứa của phần tử `fixed` bên trong →
     `.nav-links{inset:0}` chỉ cao 72px, "Trang chủ" + "Thực đơn" bị đẩy lên trên mép màn hình. Nay khai `width:100vw;height:100dvh`
     như `.nav-menu` ở style.css.
     ⚠️ **Lớp phủ `position:fixed` nằm trong khối có `backdrop-filter` / `transform` / `filter` phải khai kích thước theo viewport** —
     `inset:0` bám theo khối cha đó chứ không theo màn hình.
   - ESC đóng menu mobile + trả tiêu điểm về nút ở 141 bài blog và 404 (trang chính có từ 08/09); 404 thêm `aria-expanded`.
   - Ô tìm kiếm blog **không dấu, tách chữ, có bản viết liền**: "sinh nhat", "đà lạt sinh nhật", "dalat" đều khớp.
     `type="search"` + `enterkeyhint`; tắt JS thì giấu ô tìm + nút lọc.
   - "Đọc tiếp →" ×18 có `aria-label` kèm tên bài · icon điện thoại nav 2 trang dịp đổi emoji → SVG cho giống 2 trang kia ·
     `review-qr.html` có link về trang chủ (ẩn khi in) · link dự phòng của QR bỏ "Bấm vào đây" · FAQ trang chủ bọc link thực đơn.
   - ⚠️ **Đừng viết escape u-hex của dấu kết hợp (0300–036F) trong `js/` `css/` `components/`.** `cat-phong.js` giải mã escape
     vào bộ ký tự cần giữ → cả 8 phông +4,3 KB (đã dính lúc viết hàm bỏ dấu). `boDau()` trong blog-renderer cố ý so mã số.
     Phông subset hiện **113,1 KB** (số 109,0 KB ở mục Phông bên dưới là số cũ).
   - ⚠️ **Dấu vân lastmod (`chuHienThi` trong cap-nhat-lastmod.js) nay bỏ qua `<nav class="navbar|dip-nav">`, `<footer class="footer">`
     và thẻ `<a>`.** Trước đó đổi một nhãn footer là bot đóng dấu "Cập nhật" + báo IndexNow cho cả 27 trang sitemap.
     **Đổi hàm đó thì phải tính lại `data/dau-van-noi-dung.json` đối xứng trên bản HEAD** (lưu hàm-mới(HEAD), chỉ khi dấu vân
     đang lưu = hàm-cũ(HEAD)) — không thì lần push sau cả site bị đóng dấu. Đợt này bot chỉ còn đánh dấu 9 bài đổi chữ FAQ thật,
     và 9 bài đó vốn đã mang ngày 14/09.
   - Chưa sửa, chờ sếp: mở lightbox ảnh / phóng to menu lật rồi bấm Back là **rời trang** chứ không đóng lớp phủ (không đẩy
     history) · "Đường đi" vẫn chỉ ở footer (cố ý, xem mục Nav) · `review-qr.html` còn dòng "View Đẹp Nhất Đà Lạt" (thuộc việc
     chờ sếp về chữ "nhất").
   → Máy canh: **R18** (đường dẫn trần · nhãn nav khớp bản dịch · ESC ở 3 biến thể menu · escape dấu kết hợp) + **R13e**
   (dấu vân bỏ qua nav/footer + bọc link).

31. **Core Web Vitals — checklist #13 mục 94–103** (rà 15/09/2026). Kết luận CWV **chỉ** lấy từ Field Data p75 (CrUX / Search
   Console), điện thoại và máy tính chấm riêng, đạt khi CẢ BA LCP·INP·CLS đều Tốt; điểm Lighthouse/PageSpeed lab chỉ để chẩn đoán.
   CrUX là cửa sổ 28 ngày — bản sửa cần ~4 tuần mới hiện đủ.
   - **`node scripts/kiem-crux.js`** (`--all` cả sitemap · `--lich-su` xu hướng các kỳ): làm đúng các luật trên, in ngày cửa sổ,
     số thô lưu `plans/crux/`. Cần `CRUX_API_KEY=` trong `.env` (gitignore) — PageSpeed API ẩn danh dùng hạn mức chung nên gần
     như luôn 429. ⚠️ **Repo công khai: đừng dán key vào file nào khác.** Trang ít khách không có số riêng (CrUX trả 404).
   - **RUM** (mục 103): `js/do-khach-that.js` + `js/vendor/web-vitals.attribution.iife.js` (6.2.2, Apache-2.0, chép nguyên từ npm)
     → `dist/do-khach-that.min.js`. Gửi sự kiện GA4 `LCP` `INP` `CLS` `TTFB` kèm `metric_rating`, `nhom_trang`, `debug_*` (phần tử,
     script dài nhất của cú chạm, trạng thái tải, các chặng con). Mỗi chỉ số MỘT sự kiện/lượt xem → đếm theo `metric_rating` ra
     % lượt đạt Tốt; đổi lại INP có thể thấp hơn CrUX chút (cú chạm sau khi khách quay lại tab không tính).
     - `lazy-tracking.js` chèn nó **SAU khi bật pixel**. ⚠️ **Đừng gắn `<script src>` của nó vào HTML** — chạy lúc tải trang là đè
       lên LCP/TBT (bug #19–#24). Thư viện dùng PerformanceObserver buffered nên nạp muộn vẫn đủ số.
     - Tên + vân tay do `bundle-js.js` điền vào chỗ giữ chỗ `'__DO_KHACH_THAT__'` trong `dist/lazy-tracking.min.js`; bundle này
       phải sinh TRƯỚC lazy-tracking. Thư viện **không** qua `minify()` (regex bỏ `//` cắt hỏng code đã nén).
     - ⚠️ Giữ `send_to: 'G-2VFBZDY6CD'` — thiếu là gtag gửi cả sang Google Ads AW-18038463990.
     - Thư viện ngoài để trong `js/vendor/`: `cat-phong.js` chỉ quét `js/*.js` cấp một nên không phình phông.
     - Đổi bản web-vitals: `npm pack web-vitals`, chép `dist/web-vitals.attribution.iife.js` + LICENSE, đối chiếu lại tên trường
       attribution trong README (các bản lớn từng đổi tên).
     - GA4 chỉ cắt báo cáo theo tham số đã đăng ký ở Quản trị → Định nghĩa tuỳ chỉnh, và chỉ tính từ lúc đăng ký.
     - Kiểm cục bộ: `plans/cong-cu-do-hieu-nang/do-rum.js` (chặn domain pixel, bắt lệnh gtag qua dataLayer). ⚠️ Runtime binding
       của CDP KHÔNG kịp gửi lúc trang unload — số gửi khi rời trang phải ghi `localStorage` rồi đọc ở URL cùng origin (đã tưởng
       nhầm là lỗi code 15/09).
   - **CrUX thật 15/09** (cửa sổ 17/08–13/09): điện thoại LCP 1.897ms · **INP 264ms** · CLS 0,06 · TTFB 1.046ms → trượt INP;
     máy tính LCP 870ms · INP 104ms · **CLS 0,12** · TTFB 336ms → trượt CLS. 27 URL sitemap đều KHÔNG có số riêng (chỉ có origin).
   - ⚠️ **CLS desktop 0,12 là lỗi ĐÃ SỬA, đừng săn lại.** A/B bằng `plans/cong-cu-do-hieu-nang/do-cls-desktop.js` (1366×768, mạng
     chậm, cuộn + rê chuột), bản `9d0470c9` trước đợt sửa ↔ bản hiện tại: menu 0,1999 ↔ 0 · blog 0,9327 ↔ 0 · đường đi 0,1754 ↔ 0 ·
     trang chủ 0,0021 ↔ 0,0043. Chính là bug #28 (CSS async về → cả trang xếp lại), xảy ra cả trên máy tính. Số CrUX tự giảm khi
     cửa sổ 28 ngày trượt qua 14/09. Trên máy tính cuộn và rê chuột KHÔNG tính là "input" → rule `:hover` đổi padding/gap và nav
     co lại khi cuộn đều cộng vào CLS; đã đo: rê chuột 0 cú xô, nav co 0,0002 — không đáng sửa.
   - TTFB đo từ máy làm việc 15/09: 0,26–0,31s khi kết nối sẵn, 0,51–0,63s lượt đầu (gồm DNS+TCP+TLS), Fastly SIN `HIT` — khác xa
     p75 khách mobile 1.046ms; số chẩn đoán, không tính CWV.
   - Search Console: 0 mail về Core Web Vitals trong 120 ngày (rà Gmail 15/09). Báo cáo CWV trong GSC chỉ sếp xem được.
   → Máy canh **R8u**: bundle có web-vitals + send_to GA4 · vân tay trong lazy-tracking khớp file thật · không trang nào nạp thẳng.

32. **Meta description · Heading · Ảnh — checklist #09/#10/#11 mục 54–83** (rà 15/09/2026: quét tĩnh 168 trang + quét bản ĐÃ CHẠY JS
   bằng Chrome, 27 URL × điện thoại 412px / máy tính 1366px; công cụ để ở scratchpad, không vào repo).
   Đạt sẵn, đừng làm lại: 27/27 URL có đúng 1 meta description, không trùng nhau, không trùng title · mỗi trang 1 H1, 0 nhảy cấp (cả bản
   render), 0 heading rỗng, 0 heading bản ẩn/bản hiện trùng nhau, 0 id trùng, 0 neo mục lục hỏng · ảnh đang hiển thị đều là WebP (JPG chỉ
   còn cho og:image / schema / noscript) · 0 URL ảnh lỗi hay redirect · ảnh trong schema đều có file, ≥ 50K điểm ảnh, Article.image = og:image.
   Đã sửa:
   - **Mô tả bị cắt giữa câu**: 7/18 bài index có excerpt > 160 ký tự, generator cắt kèm "..." → nay `metaDescription` trong
     `data/blog-seo.js` (8 bài, thêm bài setup sinh nhật cho kèm cọc), hàm `moTaTrang()` dùng chung cho meta lẫn schema description.
     ⚠️ **Bài index mới có excerpt > 160 ký tự thì PHẢI viết `metaDescription`** — R19 chặn. Trang tác giả 173 → 149 ký tự; blog.html bỏ
     lặp "Đà Lạt" ×3 (sửa cả 2 node schema viết tay); trang sinh nhật / cầu hôn thêm điều kiện cọc (bug #25) ở meta lẫn schema.
   - ⚠️ **Hàm dấu vân lastmod TÍNH meta description là nội dung** (cố ý, xem đầu `cap-nhat-lastmod.js`) → đổi mô tả là bot đóng dấu
     "Cập nhật" cho trang đó. Đợt này 12 trang.
   - **Heading ngoài dàn bài**: 4 nhãn footer (h3 + 3 h4) và tiêu đề 3 thẻ "Bài viết liên quan" (h3 không có nội dung bên dưới) → `<p>`
     (xem mục Footer). So computed style trước/sau ở 6 trang × 2 khung: khớp từng thuộc tính, chỉ khác tên thẻ. h2 của section giữ nguyên.
   - **Thẻ bài ở blog.html + trang tác giả cao theo ảnh gốc**: `.blog-card-img img{height:100%}` nằm trong khối cao tự do → ảnh dọc
     1182×2560 thành thẻ cao 1.213px (máy tính) / 805px (điện thoại), heading hai thẻ cùng hàng lệch nhau hàng trăm px — thứ tự nhìn ngược
     thứ tự DOM (mục 69). Nay `.blog-card:not(.blog-featured) .blog-card-img{aspect-ratio:3/2}`.
   - **Ảnh hero 4 trang dịp là nền CSS** → Google Images không lập chỉ mục; 3/4 trang không có tấm `<img>` nào. Nay
     `<img class="dip-hero-anh" fetchpriority="high">` phủ `object-fit:cover`, preload giữ nguyên CÙNG URL (vẫn 1 lần tải). Một cỡ 1200w là
     cố ý: hero phủ theo chiều cao nên điện thoại cũng cần ≥ 1.200px thật (bug #23). ⚠️ Đừng quay về `style="background-image"` — R21 chặn.
   - **Ảnh LCP**: trang tác giả lazy đúng ảnh LCP → 2 thẻ đầu không lazy, thẻ đầu `fetchpriority="high"`; hero 141 bài thêm
     `fetchpriority="high"` (vốn là LCP, trước chỉ có `loading="eager"`).
   - **srcset/sizes**: thẻ bài liên quan không srcset → máy tính tải 1200px cho ô 317px; thẻ bài blog.html/tác giả khai `sizes` 1200px cho
     ô 560px. Nay `sizes` theo bề rộng đo bằng `do-co-anh.js`: `SIZES_THE_BAI` trong generator = `img.sizes` trong `js/blog-renderer.js`.
     ⚠️ Đổi lưới `.blog-grid` / `.blog-related-grid` thì đo lại và sửa cả hai chỗ.
   - **Alt tả chủ đề chứ không tả ảnh** (tái phạm bug #16, lần này ở trang chủ): gallery-2 là hai người đàn hát trên sân khấu mà alt ghi
     "view nhà lồng", gallery-6 là tàu chạy qua dưới dãy bàn mà alt ghi "kỷ niệm… view triệu đô", gallery-4 alt "Câu chuyện Trạm Dừng Chill"
     → viết lại 15 alt sau khi mở từng ảnh. Zoom menu lật tạo `<img>` không alt → gán `alt=""`; lightbox trang chủ bỏ `src=""` rỗng.
   - Tên file ảnh: 100% chữ thường nối gạch ngang. `gallery-N` / `tiktok-thumb-N` chung chung nhưng **cố ý không đổi tên** — đổi là mất lịch
     sử lập chỉ mục ảnh (GitHub Pages không redirect được) và kéo theo og:image / schema / precache.
   - EXIF/XMP của cả 728 ảnh đã bị xoá lúc nén → không lần được nguồn ảnh bằng máy.
   Sếp chốt 15/09/2026: **giữ trang menu như hiện tại** — không thêm bảng giá dạng chữ cho khách có JS (mục 81), đừng đề xuất lại ·
   **Trạm Dừng Chill và Xóm Lèo "là 1"** → ảnh gallery-2 có biển Xóm Lèo trên sân khấu dùng tiếp được · **cắt ảnh ngang: làm** (mục dưới).
   - **Ảnh chia sẻ + ảnh bài nhiều tỉ lệ** (sếp duyệt 15/09): og:image của 5 trang là hero-sunset.jpg DỌC 1200×1802 (index/menu/blog còn khai
     1200×630) và 4 bài index dùng ảnh dọc → Facebook/Zalo cắt giữa ảnh, còn lại mảng trời. Nay `scripts/tao-anh-chia-se.js` (chạy tay, cần
     sharp) sinh `assets/images/chia-se/<tên>-og.jpg` 1200×630 cho cả 27 URL + `-16x9/-4x3/-1x1.webp` cho ảnh 18 bài index; BlogPosting.image
     thành mảng 3 tỉ lệ (tài liệu Article của Google khuyến nghị). Đã duyệt bằng mắt cả 21 ảnh nguồn; 6 ảnh máy cắt hụt người / mất toa tàu
     → khai `tam` trong bảng ANH. ⚠️ **Thêm bài index mới hay đổi ảnh đại diện → thêm vào bảng ANH, chạy script, MỞ ẢNH RA XEM** — R22 chặn
     bài thiếu. Trang tĩnh khai og:image viết tay. og:image để JPG (bot mạng xã hội), ảnh schema để WebP.
   - ⚠️ **Hàm dấu vân lastmod nay bỏ cả MẢNG chỉ gồm URL** (`"image": [...]`, `sameAs`): bản cũ để lại `["","",""]` trong phép so, đổi ảnh bài
     sang mảng là 18 bài bị đóng dấu "Cập nhật" oan. Đã tính lại `dau-van-noi-dung.json` đối xứng trên HEAD (chỉ trang chủ đổi, 0 trang lệch);
     R13c thêm mẫu mảng. Chạy thử bot sau khi build: 0 trang bị đóng dấu.
   - **Vì sao ảnh mất EXIF** (sếp hỏi 15/09): bản đầu của 117 ảnh JPG vào repo ngày 23/03/2026 còn EXIF (Canon, iPhone 13/15 Pro/16 Pro Max,
     Lightroom, Meitu; ảnh 3.000–6.240px). Cùng ngày commit `7d5698a4` "compress all images from 1.3GB to 57MB" thu nhỏ ảnh và xoá metadata —
     sharp mặc định bỏ metadata, không script ảnh nào trong `scripts/` giữ lại. 192 JPG khác vào repo đã trống sẵn (ảnh tải từ Zalo/Facebook/
     Canva). Bản gốc còn EXIF VẪN nằm trong lịch sử git (`16516cce`, `a5dff490`) — cần bằng chứng nguồn ảnh thì lấy bằng `git show`.
   Chưa sửa, chờ sếp (memory `checklist-09-11-meta-heading-anh`): quyền dùng ảnh có mặt khách / người mẫu (mục 83) · đối chiếu snippet Google
   thật hiển thị (mục 63, cần Search Console).
   → Máy canh **R19** (meta description) · **R20** (footer/thẻ bài liên quan không heading, không heading rỗng, id không trùng, mục lục đúng
   đích) · **R21** (đủ alt, không src rỗng, hero dịp là `<img>`, ảnh LCP không lazy, srcset thẻ bài liên quan, quy ước tên file ảnh) ·
   **R22** (og:image mọi URL sitemap ngang ~1,91:1 khai đúng cỡ, twitter:image trùng og:image, bài index đủ 3 tỉ lệ, mỗi ảnh ≥ 50K điểm ảnh).

33. **Độ hiển thị trên AI Search — checklist #26 mục 234–243** (dựng bộ đo 16/09/2026). Quy trình + công cụ nằm ở
   `docs/do-hien-thi-ai/` (robots.txt chặn `/docs/` nên không lên Google, nhưng VẪN trong git — khác `plans/`).
   - **KHÔNG có API nào hỏi hộ được ChatGPT Search / AI Overviews / Copilot** đúng thứ khách thấy: kết quả đổi theo tài khoản,
     phiên, vị trí, đổi cả giữa hai lần hỏi liền nhau. Nên phần hỏi là **làm tay**, `scripts/do-hien-thi-ai.js` chỉ lo phần máy
     làm được. ⚠️ **Đừng bịa số citation** — chưa đo thì script in "chưa có lần đo nào", để nguyên vậy.
   - **Bộ câu hỏi `cau-hoi-benchmark.json`**: 20 câu (5 thương hiệu + 15 không), 5 intent, 15 vi + 5 en, mỗi câu kèm `urlKyVong`.
     Sửa câu chữ → **tăng `phienBan` + cập nhật `bamCauHoi`**, rồi đo lại từ đầu; gộp số v1 với v2 là số vô nghĩa (mục 237).
   - **Bốn trạng thái, đừng gộp thành một điểm "độ hiển thị"** (mục 239): `missing` · `mentioned` (nhắc tên, không dẫn URL) ·
     `cited` (có URL của mình VÀ link còn sống) · `replaced` (AI chọn nguồn khác — phải ghi rõ ai). `mentioned` mà không `cited`
     là tín hiệu riêng: AI biết quán nhưng lấy tin từ chỗ khác, tin sai thì mình không sửa được.
   - **URL hỏng thì KHÔNG tính là owned citation**: `--kiem-url` soi status / chuỗi redirect / canonical / noindex, URL nào hỏng
     bị loại khỏi cả Citation Rate lẫn Citation Share. Phần "trang có thật sự đỡ được tuyên bố đó không" máy **không** kiểm hộ
     được — người đo tự mở ra đọc rồi đánh `daMoKiemTuyenBo: true`, script bắt thiếu cờ này (mục 240).
   - **Ba chỉ số, đơn vị là câu trả lời** (đổi tên + sửa mẫu số 16/10/2026): **Citation Rate** = câu dẫn ≥ 1 link quán còn sống
     / tổng câu · **Brand Mention Rate** = câu nêu tên quán / tổng câu · **Citation Share** = link quán còn sống / TỔNG link mọi
     câu dẫn (`nguonDuocDan` + `nguonThayThe`). Bản cũ: share bỏ sót nguồn của câu `replaced` ở mẫu số (share thổi lên), rate
     vẫn đếm câu `cited` có link chết. ⚠️ Nhật ký phải ghi **mọi** nguồn AI dẫn, không riêng link của mình — chỉ ghi link của
     mình là share 100% giả. Link "của mình" so theo tên miền (`laCuaMinh()`), không so đầu chuỗi.
   - Mỗi lần đo phải đủ `nenTang`/`model`/`ngonNgu`/`thiTruong`/`trangThaiTaiKhoan`/`thoiDiem` + `trichDoan` hoặc `anhChup`
     (mục 238, 241). Đo mốc chính ở chế độ **ẩn danh** — tài khoản đã đăng nhập có cá nhân hoá, số đẹp giả. Nhịp: **hàng tháng**.
   - **IndexNow (mục 235) vốn đã đạt**: `bao-indexnow.js` chỉ gửi URL thật sự đổi nội dung, chặn URL ngoài miền, thử lại 3 lần,
     thoát khác 0 khi hỏng. ⚠️ Mã 200/202 chỉ là "đã nhận URL", KHÔNG phải đã crawl/đã index. Chưa gửi URL **bị xoá** — gỡ hẳn
     trang nào thì gửi tay `node scripts/bao-indexnow.js <url>`.
   - **Chờ sếp (cần đăng nhập, máy này không vào được)**: mục 234 xác minh Bing Webmaster Tools + gửi sitemap · mục 236 báo cáo
     Generative AI trong Search Console. Rà 16/09/2026: site **không** có dấu xác minh Bing nào (không `BingSiteAuth.xml`,
     không thẻ `msvalidate.01`, domain **0 bản ghi TXT**) — nhưng nếu sếp từng Import từ GSC thì hợp lệ mà không để dấu gì
     trên site, phải mở Bing Webmaster Tools mới biết.
   → Máy canh **R23**: chìa khoá IndexNow đúng 1 file + tên khớp nội dung + robots.txt không chặn nó · robots.txt còn mở cho
   Bingbot/GPTBot/OAI-SearchBot/ClaudeBot/PerplexityBot/Google-Extended (soi **mọi** khối trùng tên bot, không chỉ khối đầu) ·
   bộ câu hỏi khớp `bamCauHoi`, mã không trùng, `urlKyVong` có thật trong sitemap.

34. **Thẻ "Bài viết liên quan" chọn theo NGÀY ĐĂNG → 113/423 link dồn vào một bài, 30 thẻ rò ngôn ngữ** (16/09/2026).
   Hàm `buildRelatedPosts` cũ lấy "cùng chuyên mục, bài mới nhất trước". `an-vat-da-lat-buoi-toi` (30/07/2026) là bài mới
   nhất TOÀN SITE nên thắng ở cả hai đường: đứng đầu chuyên mục đông nhất (33 bài noindex "Ẩm thực Đà Lạt") **và** là bài
   lấp chỗ cho 13 bài thuộc "Mùa lễ hội" + "Check-in & Sống ảo" (hai chuyên mục KHÔNG có bài index nào). Kết quả đếm thật
   trên 141 file HTML: nó hứng **113/423 thẻ**, bài chủ lực `nuong-bbq-ngam-xe-lua` được **9**, `quan-nuong-da-lat-view-nha-long`
   được **3** → bài ăn vặt chợ đêm (nói về hàng quán khác, không nói về quán mình) thành hố link nội bộ lớn nhất site.
   Hàm cũng không lọc ngôn ngữ nên bài tiếng Việt trỏ sang bài tiếng Anh và ngược lại (30 thẻ).
   → Nay `data/dln-map.js` khai **bậc ý định** (thang O→C→P→R→A: tìm hiểu → chọn → tin → giá → đặt bàn) + chủ đề cho 18 bài
   đích; `chonBaiLienQuan()` chấm 0,65 chủ đề + 0,35 khoảng cách bậc, gán 3 vòng với **TRẦN CỨNG** (1,35 × phần công bằng,
   tính RIÊNG theo cụm ngôn ngữ). Không dùng hạn ngạch mềm/λ liên tục — đã cân nhắc và loại: trần một mình đủ kéo 113 → 42
   mà bỏ được toàn bộ độ nhạy tham số.
   Đo A/B cùng thước đo (bản cũ lấy từ git HEAD): link nhiều nhất **113 → 42** · thẻ đẩy khách LÊN bậc **107 (25,3%) → 208
   (49,8%)** · trang có ≥1 thẻ bậc cao hơn **65/141 → 134/141** · rò ngôn ngữ **30 → 0** · tự trỏ 0 · trùng 0 ·
   3 lần build ra hash y hệt · 0/141 bài đổi dấu vân nội dung (không bị đóng dấu "Cập nhật" oan).
   - ⚠️ **Hai trọng số 0,65/0,35 là chỗ NHẠY — đã đo, đừng vặn mò.** Đổi sang 0,60/0,40 làm **45/141 trang (31,9%)**
     đổi thẻ · 0,70/0,30 làm **27/141 (19,1%)** · 0,50/0,50 làm **105/141 (74,5%)**. Con số này đo ĐỘ RUNG chứ không đo
     chất lượng: các bảo đảm thật (không dồn cục, không rò ngôn ngữ, ≥90% trang có thẻ dẫn lên) do **R24** canh và vẫn
     đứng ở mọi mức trên. Nghĩa là trọng số là núm tinh chỉnh, không phải chỗ giữ cam kết — nhưng vặn một nhát là
     ~1/3 site vào `git diff`, nên vặn thì phải chạy lại R24 + đọc lại vài trang mẫu bằng mắt.
   - ⚠️ **`chonBaiLienQuan()` PHẢI chạy MỘT LẦN trước vòng ghi file.** Bộ đếm trần là trạng thái toàn cục; tính lại trong
     từng lần gọi thì trần không bao giờ chạm, kết quả khác hẳn mà KHÔNG chậm đi — tức sai lặng lẽ, không đồng hồ nào bắt.
   - ⚠️ **Hồ sơ bài nguồn theo thứ tự: `GHI_DE` → `DICH` → kế thừa canonical → bảng chuyên mục.** 95/123 bài noindex đã khai
     canonical sang một bài index trong `blog-seo.js` — đó là NGƯỜI biên tập tuyên bố "bài này nói cùng chuyện với bài kia",
     dùng nó thì chỉ còn 28 bài phải đoán (113/141 = 80% hồ sơ do người khai). Kế thừa là **HỢP**, không thay thế: bài
     Valentine gộp về `hen-ho-da-lat` vẫn phải giữ chủ đề `tiec` của chính nó.
   - ⚠️ **"Ẩm thực Đà Lạt" KHÔNG mặc định chủ đề `an-vat`.** Đã mở 28 bài dùng bảng chuyên mục ra đọc: 28/28 đều là bài CHỌN
     QUÁN NƯỚNG ("Quán Nhậu Đà Lạt", "Quán Nướng Mở Khuya", "Top 7 Quán Nướng View Đẹp"…). Gán `an-vat` cho chúng là đẩy
     thẳng về bài ăn vặt chợ đêm — đúng cái bệnh bản sửa này đang chữa.
   - ⚠️ **Luật từ khoá phải đủ hẹp — không máy canh nào bắt được lỗi này.** Bỏ dấu xong "Đánh **Giá Cao**" thành `danh gia cao`,
     chứa đúng chuỗi `gia ca` → bài về SỐ SAO bị gắn chủ đề giá rồi đẩy khách sang bảng giá (đã dính, vá bằng `gia ca(?!o)`).
     Chạy **`node scripts/kiem-dln-map.js --sai-lech`** để đọc bảng "bài | chủ đề được gán | chuỗi khớp" bằng mắt.
     Sửa một bài lệch thì khai vào `GHI_DE`, **đừng sửa bảng chuyên mục** — một dòng đó kéo theo hàng chục trang.
   - Cụm tiếng Anh chỉ có 2 bài index nên 2 trang EN còn 1 thẻ, 1 trang còn 2. `templates/blog-post.html` có rule
     `[data-so="1"]` / `[data-so="2"]` để lưới 3 cột không kéo giãn 1 thẻ hết 1000px.
     ⚠️ Thuộc tính `data-so` gắn vào `<div class="blog-related-grid">`, **TUYỆT ĐỐI không thêm gì vào
     `<section class="blog-related">`** — `cap-nhat-lastmod.js` dòng ~110 khớp chuỗi đó CHÍNH XÁC để loại khối này khỏi dấu
     vân; regex trượt là 141 bài bị đóng dấu "Cập nhật" + bắn IndexNow oan.
   - Thêm/bớt một bài blog làm ~30–40 file `blog/*.html` đổi khối thẻ (trần là trạng thái toàn cục) — **bình thường, cứ
     commit kèm**, giống ghi chú về 4 file `.woff2` ở mục Phông. Dấu vân đã loại khối này nên không trang nào bị đóng dấu.
   - `generate-blog-pages.js` nay **throw khi có bài lỗi** thay vì chỉ in ra. Lỗ này có từ trước: vòng ghi file bắt lỗi theo
     từng bài rồi chỉ `console.error`, build vẫn trả về 0 → file HTML **CŨ** của bài hỏng nằm nguyên trên đĩa, `git status`
     trông sạch ở đúng bài đó, và bản cũ lên thẳng production.
   → Máy canh **R24**: đích phải còn index THẬT (đọc lại `blog-seo.js`, **không suy** từ việc "có trong bảng") · không tự trỏ ·
   không trùng trong trang · không rò ngôn ngữ (đọc khoá `lang` trong bảng, không đoán theo tên file) · không đích nào quá
   **15%** tổng thẻ — cố ý là ngưỡng THÔ chứ không chép lại công thức trần, chép là đẻ thêm chỗ phải giữ đồng bộ tay ·
   `data-so` khớp số thẻ · **≥ 90% trang có thẻ dẫn lên bậc cao hơn** (thiếu mục này thì ai đó đổi bảng bậc làm tỉ lệ rơi về
   mức cũ 46% mà không ai kêu).
   - **Đích NGOÀI blog** (`DICH_NGOAI` trong dln-map.js), 2 trang:
     · `menu.html` — bậc R, **`lang: null`** nên phục vụ cả cụm Việt lẫn Anh (26 trang ẢNH, trung tính ngôn ngữ).
       Nhận **42/421 thẻ**. Nhờ nó 2 trang EN từ 1 thẻ lên 2 thẻ.
     · `duong-di/` — bậc A, **`lang: "vi"`** vì trang toàn chữ tiếng Việt (h1, hướng dẫn, FAQ). Nhận **4 thẻ**.
     ⚠️ Trang nhiều CHỮ phải khai đúng `lang`; chỉ trang gần như thuần ảnh mới để `null`. Đẩy khách đọc tiếng Anh
     vào trang tiếng Việt chỉ để đủ 3 thẻ là tối ưu con số, không tối ưu người đọc.
     Vì khối giờ có cả trang lẫn bài, tiêu đề đổi thành **"Gợi ý cho bạn" / "You might also like"** (`ui()` trong generator) —
     chữ đó nằm trong vùng bị gỡ khỏi dấu vân nên đổi được, đã kiểm.
   - ⚠️ **Mã chủ đề `di-lai` TÁCH khỏi `dat-ban` — đừng gộp lại.** Bản đầu nhét `duong di|do xe` chung vào `dat-ban`,
     nên bài "Quán Nướng Có Chỗ Đỗ Xe" / "Gần Trung Tâm" / "Gần Hồ Tuyền Lâm" chấm y hệt bài về đặt bàn, mà chúng đều
     mang thêm `nuong` nên `tip-chon-cho-ngoi-quan-nuong` luôn thắng. Kết quả: `duong-di/` chỉ được 3 thẻ và rơi vào 3 bài
     KHÔNG nói về đường đi (nhóm 10 người, team building, hoàng hôn). Tách mã xong nó về đúng 3 bài nói về vị trí/đỗ xe.
     **Thẻ đặt sai chỗ còn tệ hơn không có thẻ** — thêm đích mới thì phải mở ra xem nó rơi vào đâu, đừng chỉ đếm số.
   - ⚠️ **ĐỪNG thêm thẻ "Đặt bàn" trỏ `index.html#booking`** — đã thử rồi BỎ. `templates/blog-post.html` dòng ~119 đã có sẵn
     khối CTA nền đen nút vàng "Đặt bàn ngay →" nằm NGAY DƯỚI khối gợi ý, cùng màn hình. Thêm thẻ là nhân đôi cùng lời mời mà
     vẫn chiếm một suất: đo thật nó ăn 17 suất, kéo `team-building-da-lat` (bài index) từ 20 xuống **5** link.
     Khối gợi ý để dẫn tới trang CHƯA có lối vào rõ ràng — `menu.html` đúng loại đó, form đặt bàn thì không.
   - **GA4 cho cú bấm thẻ**: sự kiện `bam_the_goi_y` trong `js/lazy-tracking.js` (cuối file), kèm `link_url`, `link_text`,
     `o_thu` (1 = ô trái), `tu_trang`, `transport_type: 'beacon'`. Bắt ở giai đoạn **capture** và gọi `batPixel(false)` trước —
     chạm/rê chuột thường đã bật đủ 5 pixel (bug #9) nhưng khách dùng BÀN PHÍM thì chưa sự kiện nào nổ.
     ⚠️ Giữ `send_to: 'G-2VFBZDY6CD'`, thiếu là gtag gửi cả sang Google Ads. ⚠️ Không đọc thuộc tính bố cục trong handler.
     Phải đăng ký `o_thu`/`link_url` ở GA4 → Quản trị → Định nghĩa tuỳ chỉnh mới cắt báo cáo được, và chỉ tính từ lúc đăng ký.
   ⚠️ **Còn lại, chưa làm:** hai bài bậc O ít được trỏ nhất (`dac-san-da-lat-mua-ve`, `an-vat-da-lat-buoi-toi`) còn 3 link mỗi
   bài; cố ý **không** đặt "sàn" vì ép sàn là buộc phải chèn thẻ lạc đề. Hai bài EN vẫn chỉ 2 thẻ — đó là giới hạn DỮ LIỆU
   (site chỉ có 2 bài EN index), muốn 3 thẻ thì phải viết thêm bài tiếng Anh, không phải sửa bảng.

35. **Một cú bấm đếm hai lần · chuyển đổi bắn cả khi đơn rớt** (checklist #28 GTM, rà 17/09/2026).
   Site **KHÔNG dùng GTM** (0 chuỗi `GTM-` trong repo) nên 10 mục của checklist #28 phần lớn không áp
   dụng — nhưng luật 257 (trigger theo trạng thái thành công thật), 258 (hợp đồng dữ liệu) và 259 (PII)
   vẫn đúng cho cài gtag trực tiếp, và rà theo chúng thì ra 4 lỗi. 🟢 Đo trên production bằng Chrome
   (chặn bundle pixel, đọc hàng đợi `dataLayer`/`fbq.queue`/`ttq`), sửa xong đo lại trên bản local với
   webhook giả lập bằng CDP — công cụ để ở scratchpad, không vào repo.
   - **Bắn đôi ở 3 nút.** `initContactTracking()` trong `js/utils.js` bắt click ở cấp **document** cho
     MỌI `<a>` trỏ `tel:`/`zalo.me`. Ba nút mạnh nhất lại có bộ đếm riêng gắn thẳng vào chúng
     (`js/fab-contact.js` × 2, `#zaloQuickBook` trong index.html) → mỗi cú bấm đẻ ra **2 × Contact cho
     Meta và TikTok**, tức tín hiệu tối ưu quảng cáo phồng gấp đôi ở đúng chỗ ra khách. Bản cũ **đã**
     loại trừ `.fab-contact` cho RIÊNG link Facebook — biết bệnh mà chỉ vá một chỗ.
     → Nay loại trừ ở MỘT nơi, trước khi phân loại: `if (link.closest(CO_BO_DEM_RIENG)) return;`.
     ⚠️ **Thêm nút mới có `trackEvent` riêng thì phải khai selector vào `CO_BO_DEM_RIENG`** (js/utils.js),
     không thì nó lại đếm hai lần. R25 chặn.
     ⚠️ Nút "Đặt nhanh qua Zalo" đổi tên sự kiện GA4 `contact` → **`click_zalo`** (vị trí nằm ở
     `event_label`): bộ nghe chung không còn bắn hộ nó nữa, giữ tên cũ là nó rơi khỏi báo cáo click_zalo.
   - **`mode:'no-cors'` là thứ làm mình mù.** Với no-cors trình duyệt trả "opaque response": promise
     resolve **kể cả khi máy chủ trả 500 hoặc deployment đã chết**, `res.ok` luôn false, `status` luôn 0.
     Nên `try/catch` quanh nó chỉ bắt được lỗi MẠNG, và conversion Google Ads + Meta Lead vẫn bắn dù đơn
     rớt sạch — đúng kịch bản bug #4 (deployment sai quyền) từng gây ra, chỉ khác là lần đó số vẫn đẹp.
     🟢 Đo 17/09/2026: webhook Apps Script **có CORS thật** (GET → `type: "cors"`, đọc được thân JSON), và
     `Content-Type: text/plain` là "simple request" nên không sinh preflight → **bỏ `no-cors` đi là đọc
     được mã trả về, không phải đổi gì phía Apps Script**. ⚠️ Đừng thêm `no-cors` lại "cho chắc".
   - **Chuyển đổi chỉ bắn khi đơn lưu được.** `js/booking.js` tách hai cờ: `appOk` (app đặt bàn) và
     `sheetOk` (Apps Script). ⚠️ **Hai câu hỏi khác nhau, đừng gộp một cờ**: `webhookOk = appOk && sheetOk`
     quyết định có cảnh báo khách (chỉ cần Apps Script hỏng là nhân viên không nhận Telegram/Zalo, dù đơn
     đã nằm trong app); `daLuuDuoc = appOk || sheetOk` quyết định có đếm chuyển đổi. 4 trang dịp dùng
     `luuOk` = `res.ok`, và **mở Zalo trong MỌI trường hợp** — webhook hỏng thì tin nhắn Zalo là đường
     duy nhất còn lại để đơn tới quán (bản cũ gặp lỗi chỉ báo "gọi điện" rồi bỏ đó).
   - **`dip/sinh-nhat.html` xử lý form HAI LẦN.** Nó là trang dịp duy nhất nạp `js/booking.js`, mà file đó
     tự gắn handler submit vào `#bookingForm` — chú thích "Override booking form behavior" là **nhầm**:
     không thay thế gì cả, chỉ thêm bộ xử lý thứ hai. 🟢 Đo: mỗi đơn POST **2 lần** sang Apps Script +
     2 × conversion + 2 × Meta Lead. Đã gỡ thẻ script (sếp chốt 17/09) — 3 trang dịp kia vốn không nạp.
     Đánh đổi: mất bước kiểm SĐT 10 số của booking.js, ngang bằng 3 trang dịp kia.
   - 🟢 **PII sạch, không phải sửa** (mục 259): pixel chỉ nhận `num_guests`/`source`/`content_category`.
     Tên + SĐT chỉ đi tới webhook của quán và tin nhắn Zalo, không vào payload đo lường nào.
     ⚠️ Pixel Meta và TikTok còn **tự chép `href` của nút khách vừa bấm** → nút nào mở tin nhắn điền sẵn tên + số thì `href`
     phải để trơn, đủ tin chỉ ghép lúc bấm (#61).
   - ✅ **Đơn rớt không còn báo "thành công"** (sửa 30/09/2026, sếp duyệt). Trước đó trang chủ hiện
     "Đã gửi thông tin thành công!" cả khi app lẫn Apps Script đều hỏng, rồi xoá form. Nay
     `moHopThoaiDatBan(daLuuDuoc, zaloUrl)` trong `js/booking.js` có 2 trạng thái: lưu được → "Còn một bước" (#61);
     rớt → dấu ! cam, "Chưa gửi được đơn đặt bàn", tiêu điểm vào nút "Gửi đơn qua Zalo", **form giữ
     nguyên chữ**. Chữ đổi bằng cách gắn lại `data-i18n` (khoá `modal.fail.*`) để nút EN dịch đúng
     trạng thái đang hiện.
     ⚠️ **Cửa sổ Zalo tự mở hay bị trình duyệt chặn**: `window.open` chạy sau 2 lần chờ máy chủ + 1 giây
     nên không còn tính là cú bấm của khách (Safari iPhone chặt nhất). Vì vậy hộp thoại luôn có nút
     `#modalZaloBtn` (thẻ `<a>` tới Zalo OA, link trơn — #60) — bộ nghe chung đếm nó 1 lần như mọi link Zalo.
     4 trang dịp không có hộp thoại: `window.open` trả `null` (bị chặn) thì `alert` rồi
     `location.href = zaloUrl` (từ 17/12/2026 làm cả khi đơn đã lưu, #61). Đừng bỏ độ trễ 1 giây "cho đỡ bị chặn": nó cho pixel kịp gửi trước khi
     điện thoại nhảy sang app Zalo, còn nút bấm tay đã lo phần bị chặn.
     Đo 30/09 (Chrome 412px, webhook giả lập, `window.open` giả bị chặn): trang chủ đơn rớt → hộp thoại
     lỗi + nút Zalo có tin điền sẵn + form còn tên; đơn lưu được → như cũ, form xoá; trang dịp đơn rớt +
     Zalo bị chặn → chuyển sang zalo.me 1 lần. R25 mục (e) canh — bẻ thử 3 kiểu, bắt đủ 3.
   - **Consent (mục 260) chưa có gì**: không cookie banner, không Consent Mode, chưa có trang chính sách.
     Nháp nằm ở `docs/nhap-chinh-sach-du-lieu.md` (soạn 13/09), chờ sếp duyệt. Clarity đang quay màn hình
     khách gồm cả lúc gõ form mà code không khai `data-clarity-mask` nào — mức che phụ thuộc hoàn toàn
     cấu hình trong dashboard Clarity, chỉ sếp mở xem được.
   - **Có nên chuyển sang GTM? KHÔNG** (em khuyến nghị, sếp chưa bác): điểm PageSpeed mobile 98 đang dựa
     vào việc pixel không chạy lúc tải (bug #9/#20/#24); nhét container GTM ~90 KB chạy sớm là phá đúng
     cơ chế đó. GTM đáng giá khi nhiều người sửa tag mà không được đụng code — ở đây git đã lo phần
     version/rollback tốt hơn, và GTM **không** chữa được lỗi bắn đôi (lỗi nằm ở hai bộ listener).
   → Máy canh **R25**: bộ nghe chung phải còn loại trừ `CO_BO_DEM_RIENG` · mọi nút có bộ đếm riêng phải
   nằm trong danh sách đó · 0 chỗ gửi đơn bằng `no-cors` · `conversion_event_submit_lead_form` phải nằm
   trong nhánh `if (luuOk)`/`if (daLuuDuoc)` · trang dịp không được vừa nạp booking.js vừa có handler
   submit inline. ⚠️ Luật **bỏ chú thích trước khi quét** — chính lời dặn "đừng dùng no-cors" cũng chứa
   chuỗi đó, quét thô là luật tự báo phạm lời dặn của mình (bài học bug #10).

36. **Search Console: property chỉ bao một nửa site · sitemap sạch nhưng 15 trang chưa được lập chỉ mục**
   (checklist #29, rà 18/09/2026). Chín trong mười mục của checklist này **chỉ xem được khi đăng nhập GSC** —
   máy này không vào được, nên quy trình + số đo để ở **`docs/search-console.md`** (robots chặn `/docs/` nhưng
   file VẪN trong git). Phần máy làm được đã đo và đã canh:
   - 🟢 **27/27 URL sitemap gọi thật đều 200, 0 chuyển hướng, 0 `X-Robots-Tag`, canonical tự trỏ, 0 noindex**
     (mục 266 đạt). URL lạ trả 404 thật, không soft-404. `www` → 301 → không-www.
   - ✅ **ĐÃ SỬA 10/10/2026: sếp bật Enforce HTTPS** — `http://` nay 301 sang https, giữ nguyên đường dẫn + tham số.
     ⚠️ Trang Settings → Pages chỉ tài khoản CHỦ `hongtuan104-debug` mở được; tài khoản cộng tác viên gặp 404.
     Trước đó (đo 18/09): `http://tramdungchill.vn/` trả 200, KHÔNG 301 sang https. Property là URL-prefix
     `https://tramdungchill.vn/` (xác minh 22/03/2026 bằng file `googlef9138a5a20ad2da4.html`) nên bản http
     nằm NGOÀI mọi báo cáo. Sửa = tick **Enforce HTTPS** trong GitHub Pages → Settings → Pages. **Máy này
     không bấm hộ được**: không có `gh` CLI, không có token, MCP github không có tool cho Pages API.
   - 🟢 **Miền 0 bản ghi TXT** (tra qua dns.google 18/09) → **chưa có Domain property**; Domain property chỉ
     xác minh bằng DNS nên đây là kết luận chắc, không phải suy đoán. DNS ở iNET (`ns1/ns2/ns3.inet.vn`).
   - 🟢 **Thư GSC 09/09/2026: Google đang xác thực bản sửa "Đã phát hiện – hiện chưa được lập chỉ mục",
     ảnh hưởng 15 trang trong sitemap.** Tới 18/09 chưa có thư kết quả. Sitemap đã sạch về kỹ thuật nên
     nguyên nhân KHÔNG nằm ở sitemap — gửi lại sitemap không chữa được gì. Đếm link nội bộ: 18 bài blog
     index nhận 5–9 link từ trang cũng đang index, **11 bài không có link nào từ thân trang chủ**.
   - 🟢 Rà hộp thư 365 ngày: **0 thư thao tác thủ công, 0 thư cảnh báo bảo mật** (mục 273). Thư 17/08 báo
     "nguyên nhân mới: Bị loại trừ bởi thẻ 'noindex'" là 123 bài noindex có chủ đích — mục 267 nói rõ loại
     này KHÔNG phải lỗi cần đưa về 0. Hiệu suất: T5 388 → T6 777 → T7 800 → T8 793 lượt nhấp (đứng yên).
   - ✅ **ĐÃ SỬA 18/09/2026 (sếp duyệt): trang chủ chỉ còn MỘT địa chỉ `/`.** Trước đó 1.960 link nội bộ trỏ
     `index.html` trong khi canonical + sitemap khai `/` — hai URL cùng nội dung, mà link nội bộ (một tín
     hiệu Google dùng để chọn canonical) lại trỏ bản không phải bản mình khai. Đổi **2.496 link / 158 file**:
     `components/nav.html` · 4 lời gọi `navItem()` trong `generate-footer.js` · `templates/blog-post.html` ·
     `data/blog-data.js` (475) · `data/blog-seo.js` (34) · trang tĩnh + 141 bài (máy sinh lại).
     - `fixLinksIn()` (layout-loader) và `buildNav()` (generate-nav.js) **vốn đã bỏ qua href bắt đầu bằng `/`**
       nên không phải sửa. Chỗ PHẢI sửa là `navItem()` trong generate-footer.js: nó cộng `opts.prefix` vô điều
       kiện → `../#booking`. Nay có lớp chắn `/^(\/|https?:|#|tel:|mailto:)/`.
     - `fixAssetPaths()` trong `generate-blog-pages.js` đổi từ "thêm `../`" thành **chuẩn hoá về `/`** — lưới
       đỡ cho nội dung cũ trong blog-data.js còn chép lối viết cũ.
     - Đo sau khi sửa: 5.282 link nội bộ đều trỏ file có thật · 0 neo `#id` hỏng · **27/27 dấu vân nội dung
       không đổi** (dấu vân bỏ thẻ `<a>` + nav + footer nên không trang nào bị đóng dấu "Cập nhật" oan) · 60/60 PASS.
     - ⚠️ Trang chủ vẫn dùng neo (`#home`, `#booking`) qua `data-home-href` — ĐỪNG đổi thành `/#booking`, bấm
       vào là tải lại cả trang. `sw.js` vẫn precache `/index.html` (đường dẫn file + mốc dự phòng offline
       `caches.match('/index.html')`), đó KHÔNG phải link, để nguyên.
   - ⚠️ **Luật đọc sitemap phải chịu được sitemap hỏng.** R19 (meta description) và R22 (og:image) đọc thẳng
     `readFileSync` theo URL sitemap → khai một URL kiểu thư mục thiếu dấu `/` là ném **EISDIR**, cả bộ 60
     luật tắt ngang, không in nổi dòng nào. Đã chèn lớp chắn `existsSync + isFile → continue` cho cả hai, và
     **R26 đặt SỚM (ngay sau khối R12+R13)** để URL hỏng được báo trước khi luật khác tin vào nó.
   → Máy canh **R26** trong `seo-geo-verify.js`: file xác minh `google*.html` đúng 1 cái, nội dung khớp tên,
   robots.txt không chặn nó · mọi `<loc>` là https đúng miền (không www), không tham số/neo, không trùng, có
   file thật, canonical tự trỏ, không noindex, không phải URL thư mục thiếu `/` · robots.txt khai đúng 1 dòng
   Sitemap · 0 link nội bộ tự đẻ 301 (trỏ http/www của chính mình, hay thư mục thiếu `/`).
   → Sau deploy: **`node scripts/kiem-sitemap-live.js`** (`--nhanh` = chỉ xem header) gọi thật 27 URL + 3 bản
   khác của trang chủ + file xác minh + sitemap/robots. Header `X-Robots-Tag` và cú 301 chỉ lộ ở đây, đọc
   file trong repo không bao giờ thấy. ⚠️ Chạy SAU khi Pages deploy xong, không thì báo nhầm bản cũ.
   ⚠️ **Chờ sếp** (chi tiết trong `docs/search-console.md`): ~~bật Enforce HTTPS~~ (xong 10/10/2026) · thêm Domain property (bản ghi
   TXT ở iNET) · thêm chủ sở hữu thứ 2 · gửi em danh sách 15 URL "đã phát hiện – chưa lập chỉ mục" · quyết
   việc đổi 1.960 link nội bộ sang `/`.

37. **Apps Script lỗi mà chuyển đổi vẫn đếm · URL mang SĐT tới 4 nền tảng · pixel chạy ở máy nội bộ** (checklist #30
   "Công cụ theo dõi khác", rà 19/09/2026). Quy trình + hợp đồng sự kiện + việc chờ sếp: **`docs/do-luong.md`**.
   🟢 Đo bằng Chrome trên production, CHẶN mọi hit gửi đi (Chrome không phân giải được tên miền nào ngoài site,
   script pixel do Node tải hộ, webhook giả lập) — không đơn nào tới quán, không số nào vào tài khoản quảng cáo.
   Công cụ đó nay là **`scripts/kiem-do-luong-live.js`** (`--cuc-bo` chấm bản trên máy trước khi push, `--nhanh`).
   - **Đạt sẵn, đừng làm lại:** mỗi cú bấm gọi/Zalo = đúng 1 Contact trên Meta + TikTok (bản sửa #35 đứng vững) ·
     Lead Meta và CompleteRegistration TikTok cùng `event_id` · bấm gọi/Zalo KHÔNG là chuyển đổi Google Ads ·
     trang dịp không khai `AW-` nhưng chuyển đổi vẫn tới Ads qua liên kết GA4 (một hit `/measurement/conversion`,
     trang chủ cũng chỉ một — không đếm đôi) · 359 link tel đều 0989765070, schema `+84989765070`, không số động ·
     0 link nội bộ gắn UTM · Meta tắt Automatic Advanced Matching, bật Traffic Permissions.
   - **Apps Script luôn trả HTTP 200.** ContentService không đặt được mã HTTP; doPost bắt lỗi rồi trả
     `{"status":"error"}` vẫn là 200. Bản sửa #35 chỉ xét `res.ok` → giả lập "app 500 + Apps Script báo lỗi" thì
     cả 4 nền tảng vẫn đếm 1 chuyển đổi (production trượt đúng mục này). Nay `booking.js` + 4 trang dịp đọc thân
     trả lời, chỉ coi là hỏng khi thân NÓI RÕ `status === 'error'` — thân lạ thì vẫn tin `res.ok`, kẻo Apps Script
     đổi định dạng là tắt sạch chuyển đổi. Bản đang chạy trả `{"status":"ok",…}` cho GET (đã gọi thử).
     App trả `deduped: true` (khách gửi lại trong 5 phút) → không đếm lần hai: `if (daLuuDuoc && !donTrung)`.
   - **URL mang `?name=&phone=`** (form không khai `method`; JS đặt bàn không chạy thì trình duyệt tự gửi GET) →
     🟢 GA4, Google Ads, Meta, TikTok nhận NGUYÊN VĂN tên + SĐT trong địa chỉ trang; GA4 chỉ tự che email.
     `lazy-tracking.js` nay gỡ `name/phone/note/email` bằng `history.replaceState` TRƯỚC khi bật pixel;
     `date/time/guests` cố ý để lại làm dấu hiệu "JS đặt bàn hỏng ở trang này" trong báo cáo GA4.
   - **Pixel ở máy làm việc / máy nội bộ:** `lazy-tracking.js` không bật gì trên localhost / 127.x / LAN / file://
     (công cụ đo cần pixel thật: `?pixel_thu=1` và tự chặn hit — `plans/cong-cu-do-hieu-nang/do-inp-loaf.js` cũ chạy
     pixel thật ở máy này, cần thêm tham số đó). Máy chủ quán / nhân viên: mở `/?noi_bo=1` một lần (lưu
     localStorage `tdc_noi_bo`), `?noi_bo=0` để bỏ — lọc IP của GA4 vô dụng với 4G, Meta/TikTok không có lọc.
   - **`review-qr.html` gỡ hết pixel**: trang in QR cho nhân viên, mã QR trỏ thẳng trang viết đánh giá Google →
     mọi lượt xem là người trong quán, làm bẩn khán giả remarketing. Gỡ luôn 3 thẻ dns-prefetch (toi-uu-tai-trang
     chỉ chèn khi trang có script pixel nên không tự quay lại).
   - Form đặt bàn (trang chủ + 4 trang dịp) thêm `data-clarity-mask="True"` — che trong bản quay Clarity bất kể
     dashboard. **UTM: sếp chốt 20/09/2026 KHÔNG đụng gì** (mục 282 vốn đạt: quy ước + công cụ tạo link đã lo phần
     chữ thường, 0 link nội bộ gắn UTM) — bản chuẩn hoá chữ thường trong `getTrafficSource` đã gỡ, đừng thêm lại.
   - ⚠️ **Đo Meta bằng Chrome headless:** cấu hình Meta có luật chặn bot chứa `HeadlessChrome/` → phải đặt UA thường;
     và phải trả ảnh GIF cho `/tr` — trả 204 rỗng là Meta tự gửi lại bằng đường dự phòng, trông y như đếm đôi (đã
     suýt báo nhầm). Xin cấu hình với `domain=127.0.0.1` thì Meta trả `prohibitedPixels` → công cụ đổi domain khi tải hộ.
   - ⚠️ Chú thích mới trong `js/` từng kéo chữ "RÕ" (Õ, U+00D5 — site chưa dùng) vào phông subset → 4 file phông +
     `style.min.css` đổi vân tay, mọi khách quay lại tải lại ~200 KB chỉ vì một chú thích. Đã viết thường. Trước khi
     commit, `git status` mà thấy `.woff2` đổi thì dò ký tự mới bằng cách so với HEAD.
   - 🟡 Chưa sửa, ghi nhận: khách từng vào bằng quảng cáo rồi 30 ngày sau quay lại từ Google vẫn bị ghi nguồn cũ
     (`tdc_source_last` đứng trước referrer trong `getTrafficSource`) — đổi là đổi mô hình quy nguồn, chờ sếp.
   → Máy canh **R27**: chặn máy nội bộ + gỡ PII nằm TRƯỚC `batPixel` (nguồn lẫn dist) · mọi nơi gửi Apps Script
   đọc `status === 'error'` · không `data.name/phone/note`, `cleanPhone` trong fbq/ttq/gtag · booking.js loại đơn
   trùng · `review-qr.html` + `dev/*.html` sạch pixel · mọi `#bookingForm` có `data-clarity-mask`. Đã bẻ thử 6 kiểu, bắt đủ 6.
   ⚠️ **Chờ sếp** (chi tiết `docs/do-luong.md` mục 8): `?noi_bo=1` trên máy nội bộ · Events Manager Meta/TikTok
   (Business Asset, Test Events, CAPI có chạy phía app không, TikTok `advertiserID: "0"`) · quyết Advanced Matching
   TikTok + "thu thập dữ liệu người dùng tự động" của Google tag (đang BẬT) · che tham số trong GA4 · cảnh báo khi
   chuyển đổi = 0 · Masking + chặn IP trong Clarity · đối soát hằng tuần · duyệt chính sách dữ liệu / banner đồng ý ·
   Clarity cho trang đường đi.
   Sếp duyệt push 22/09/2026 (sau khi đọc bảng ảnh hưởng: chuyển đổi có thể giảm nhẹ vì thôi đếm đơn rớt/đơn trùng
   → ghi chú ngày này trong Google Ads + GA4 để khỏi đọc nhầm là quảng cáo kém).

38. **Bộ ảnh Canon "Viết Báo" — tên file, và tàu thật khác toa check-in** (22/09/2026, commit `02f77ab3`, `d8077a36`).
   Sếp gửi 24 ảnh qua Drive; dùng cho 2 thẻ + 2 ô gallery trang chủ, hero 3 trang dịp, ảnh đại diện 6 bài blog.
   - **Tên file: tả đúng thứ trong ảnh + có `da-lat`** (sếp dặn, cho SEO) — một lần mỗi tên, ghép cụm khách hay tìm
     (`quan-nuong-da-lat-…`, `tau-lua-da-lat-…`, `cap-doi-bien-cau-hon-da-lat`), không ghi điều ảnh không chứng minh
     được (tàu "đang chạy", cổng "vào"). Không để tên máy ảnh (`3M0A…`, `IMG_…`).
   - Ảnh mới đặt **tên mới**, không chép đè `gallery-N`: service worker giữ `/assets/images/` kiểu cache-first, đè cùng
     tên là khách cũ còn thấy ảnh cũ. `gallery-N` vẫn cố ý giữ tên (lịch sử lập chỉ mục ảnh, xem #32).
   - ⚠️ **Toa cửa sổ BO TRÒN khung đỏ nâu (mái trắng) là khu check-in đoàn tàu riêng của quán**, không phải tàu
     Đà Lạt – Trại Mát (sếp xác nhận 22/09/2026) — đã từng đặt nhầm dưới thẻ "Khoảnh Khắc Săn Tàu", gỡ ở `d8077a36`.
     Tàu thật: toa cửa sổ **vuông** viền vàng, chữ "DALAT PLATEAU RAIL ROAD" + "VNR". Toa bo tròn viền LED trắng ban
     đêm (ảnh quán về đêm, nhóm bạn) chưa hỏi → alt chỉ ghi "toa tàu sáng đèn". **Ảnh nào không thấy chữ VNR thì
     đừng gắn tên tuyến và đừng dùng cho nội dung "săn tàu" / "view xe lửa".**
   - Quy trình: xuất 1200px từ ảnh gốc Drive → thêm tên vào `scripts/tao-anh-webp.js` (trang chủ/dịp) hoặc tạo bộ
     `.webp` + `-400w` + `-800w` trong `assets/images/blog/` → bảng `ANH` của `tao-anh-chia-se.js` → **mở ảnh cắt ra
     xem** (3 khung máy tự cắt mất chữ đèn / bảng tên, phải khai `tam`).

39. **Setup hứa "hoa tươi, nến" trong khi hoa là hoa nhựa, không có nến** (23/09/2026, commit `bd4c08c9` + commit sau nó).
   Trang cầu hôn có thẻ "Hoa hồng đỏ — bó hoa hồng tươi" + "Hàng nến lung linh"; trang sinh nhật có thẻ "Nến lung linh";
   ~70 câu ở trang chủ (cả bản dịch EN), llms.txt, 31 bài blog ghi "hoa tươi, nến và bảng chúc mừng".
   - Đã gỡ 3 thẻ; lưới 4 thẻ (cầu hôn) dùng `.dip-features-4` = 2×2, lưới 5 thẻ (sinh nhật) dùng `.dip-features-5` = flex,
     hàng cuối căn giữa (`css/dip-landing.css`). Bỏ luôn câu "tặng 1 bông hồng cho mỗi khách nữ" (bài 8/3).
   - "hoa tươi" → "hoa trang trí"; "nến" gỡ khỏi mọi câu tả setup. Giữ nguyên: thổi nến bánh kem, lễ hội hoa, hoa khô làm
     quà, "than hoa tươi", lời khuyên khi chọn quán khác.
   - **Ảnh `gallery-3` / `gallery-4` CÓ nến thật trong ảnh** (chân nến 3 cây; 1 cây nến sau bình hoa) → sếp bảo thay (23/09):
     `gallery-3` ← `ban-tiec-trang-tri-hoang-hon-da-lat` (IMG_0246 bộ "Viết Báo", cắt bỏ khách thật ở mép phải; hero + og
     trang sinh nhật + ô gallery, nhãn ô đổi "Tiệc sinh nhật" → "Bàn tiệc trang trí" vì ảnh không phải cảnh sinh nhật) ·
     `gallery-4` ← `cap-doi-ngam-hoang-hon-nha-long-da-lat` (IMG_5378; mục Câu chuyện + ô "Hẹn hò"). File `gallery-3/4` cũ
     vẫn để trên đĩa (không trang nào gọi) — xoá là 404 với Google Images. **Chọn ảnh setup mới: mở ra soi nến trước.**
   → Máy canh: mẫu thứ 11 trong **R8r** (câu có setup/trang trí/bàn tiệc mà nhắc hoa tươi / nến / hoa hồng / candle / rose).

40. **TẠM ẨN bài `tip-chon-cho-ngoi-quan-nuong`** ("Chỗ ngồi quán nướng Đà Lạt: dãy nào ngắm được xe lửa?") — sếp Tuấn
   bảo 23/09/2026, chưa nói lý do / hạn. Cách ẩn là cơ chế sẵn có: khai `"tip-chon-cho-ngoi-quan-nuong": ""` trong
   `noindex` của `data/blog-seo.js` → trang mang `noindex`, ra khỏi sitemap, trang Blog, danh sách tĩnh, trang tác giả,
   thẻ "Gợi ý cho bạn". URL vẫn mở được nếu ai có link (GitHub Pages không trả 404 cho file còn tồn tại).
   **Hiện lại = làm ngược 4 chỗ** (đều có ghi chú "TẠM ẨN 23/09/2026"): xoá dòng noindex · mở comment dòng của nó trong
   `DICH` ở `data/dln-map.js` (generator throw nếu đích đang noindex nên phải gỡ khi ẩn) · chép lại thẻ `<p>` link
   `data-i18n="seat.guide"` cuối mục `#chon-cho-ngoi` trang chủ (khoá dịch vẫn còn trong translations.js) · chép lại câu
   "Muốn xem kỹ từng dãy trước khi nhắn, quán có bài riêng về <a…>cách chọn chỗ ngồi theo dãy</a>. Còn đặt bàn…" trong bài
   `quan-an-gia-dinh-da-lat` (blog-seo.js). Lấy bản gốc bằng `git show <commit ẩn bài>^:<file>`.
   ⚠️ Mục "Chọn chỗ ngồi" trên trang chủ (3 thẻ dãy bàn) và câu về dãy G / "kín chỗ trước 2–4 tuần" trong vài bài khác
   **vẫn đang hiện** — sếp chỉ bảo ẩn bài.

41. **Thay TOÀN BỘ ảnh chụp cũ bằng bộ "Viết Báo"** (sếp Tuấn 23/09/2026: "thay tất cả ảnh cũ… thay toàn bộ").
   Quét mọi trang web thật + dist: **0 ảnh chụp cũ còn được gọi**. Cố ý GIỮ: `tiktok-thumb-*` (poster của video TikTok thật,
   thay là ảnh chờ không khớp video), `hero-video.mp4`, trang menu in (`menu-pages/`), favicon. File ảnh cũ để nguyên trên
   đĩa (xoá là 404 với Google Images), không trang nào gọi.
   - **Blog:** 136 ảnh đại diện + 236 ảnh chèn trong 141 bài (`data/blog-data.js`, 2 ghi đè trong `blog-seo.js`). Máy chia
     theo chủ đề tên file cũ (view-xe-lua → CHỈ 2 ảnh tàu thật · mon/ban-nuong → ảnh bàn lẩu nướng · view-nha-long có chữ
     "đêm/lên đèn" → ảnh đêm…), mỗi bài không lặp ảnh, bài tiếng Anh alt tiếng Anh. 11 bài index chọn ảnh đại diện bằng tay.
     Ảnh dùng trong blog nằm ở `assets/images/blog/<tên>.webp` + `-800w` + `-400w` (1200x800).
   - **Trang chủ:** poster hero (= LCP điện thoại) `co-gai-ngam-hoang-hon-nha-long-da-lat` dọc 1200x1802 / webp 1000x1502 —
     ⚠️ bản CÙNG TÊN trong `blog/` là bản NGANG, ảnh cắt chia sẻ phải lấy bản blog. Thẻ "Chiều Vàng Thung Lũng" + ảnh chia sẻ
     5 trang tĩnh ← `hoang-hon-nha-long-da-lat` · ô gallery 5 ← cổng tròn ban ngày, nhãn "View xe lửa" → **"View nhà lồng"**
     (2 ảnh tàu thật đã nằm ở thẻ trải nghiệm) · ô 6 "Kỷ niệm" ← cặp đôi vườn hoa · schema Restaurant.image · nền mờ khối đặt
     bàn `nen-dat-ban-quan-nuong-da-lat` (css/style.css). Thẻ gợi ý trỏ Thực đơn / Đường đi (`DICH_NGOAI` trong dln-map.js).
   - **Săn tàu:** mục "Ảnh thật tại quán" 4 ảnh → 2 (bộ mới chỉ có 2 ảnh tàu THẬT: 3M0A7471 ngày, 3M0A6094 đêm).
   - `tao-anh-chia-se.js`: bảng ANH chỉ còn ảnh đang dùng, **mỗi ảnh MỘT dòng** (tên ảnh cắt theo tên file — hai dòng cùng tên
     là ghi đè nhau). Khung vuông 2 ảnh phải khai tâm tay (máy cắt hụt người).
   - **KHÔNG dùng 4 ảnh:** IMG_0902 / 5365 / 5381 treo biển "Tiệm Nướng & Chill Xóm Lèo" kèm SĐT 0764 527 336 (khác số quán —
     khách dễ nhầm) · IMG_5385 nền đầy khách thật lộ mặt. Ảnh có khách thật đang dùng (3M0A4655, 3M0A6094, IMG_2298) vẫn chờ
     sếp về quyền ảnh (mục 83) — nay mỗi ảnh xuất hiện ~27 lần trong blog.

42. **Ảnh minh hoạ lấy từ Wikimedia Commons cho mục nói về nơi KHÁC ngoài quán** (sếp bảo "tìm ảnh trên mạng", 23/09/2026).
   30 khung / 28 ảnh trong 10 bài index: đặc sản mua về (6) · ăn vặt buổi tối (4) · về đêm đi đâu (4) · cắm trại (4) ·
   lịch trình 3N2Đ (4) · mùa nào đẹp (3) · nướng ngắm xe lửa (2) · view nhà lồng (1) · 2 bài tiếng Anh (1+1).
   - ⚠️ **Thân bài của 19 bài trong `pillars` (`data/blog-seo.js`) GHI ĐÈ thân bài cùng id trong `data/blog-data.js`** —
     gồm cả 17 bài đang index. Sửa `body` trong blog-data.js cho các bài đó là sửa bản chết, build không đổi gì (đã dính: chèn
     27 ảnh vào blog-data.js rồi mới phát hiện, hoàn tác). Trước đợt này thân pillar có **0 ảnh chèn**; "236 ảnh chèn" ở #41
     nằm trong bản chết + bài noindex. Tra nhanh: `pillars[id].body` có thì sửa ở blog-seo.js (đọc `vm`, thay chuỗi đã mã hoá
     `JSON.stringify(s).slice(1,-1)` — xem #25).
   - **Chỉ dùng ảnh giấy phép tự do** (CC BY, CC BY-SA, phạm vi công cộng — không NC/ND), tải về tự chứa, WebP 1200/800/400
     (ảnh gốc hẹp hơn 1200 thì giữ nguyên cỡ, không phóng — dã quỳ 1000w). Mỗi ảnh nằm trong `<figure class="anh-nguon">`
     + figcaption "Ảnh: <tác giả>, <giấy phép>, qua Wikimedia Commons.", link `rel="nofollow"` (ghi công, không phải trích
     nguồn — R8d bỏ qua nofollow). CSS `.anh-nguon` ở `style.css`.
   - ⚠️ **KHÔNG cắt ảnh — giữ nguyên khung gốc** (sếp bỏ chữ "đã cắt khung" 23/09/2026). CC BY / BY-SA **4.0** buộc khai
     "đã chỉnh sửa" nếu cắt; thu nhỏ + đổi định dạng thì giấy phép cho phép (mục 2(a)(4)), không phải khai. Vì vậy ảnh mang
     đủ tỉ lệ gốc (4:3, 3:2, 16:9…). Sổ ghi `rongGoc`/`caoGoc`, R28 mục (d) chặn ảnh bị cắt. Muốn cắt thì phải ghi lại
     "đã chỉnh sửa" trong chú thích.
   - **Ảnh ngoài KHÔNG dùng để tả quán**, không làm ảnh đại diện / og:image (ảnh chia sẻ không mang được chú thích). Mục nói về
     chính quán thì dùng ảnh thật của quán (bộ "Viết Báo"). 7 bài index còn lại toàn nói về quán → đã chèn ảnh quán ở #44.
   - Viết alt/chú thích theo thứ THẤY trong ảnh, không gắn địa danh ảnh không chứng minh được: ảnh bánh căn không rõ nơi chụp →
     tên `banh-can-do-khuon-dat-nung` (không "da-lat"); cây cà phê → "gần Đà Lạt", không ghi Cầu Đất/Arabica. Loại ảnh lấy
     người lạ làm chủ thể (giấy phép CC lo bản quyền, không lo quyền hình ảnh cá nhân) và ảnh có watermark to.
   - `fixAssetPaths()` (generate-blog-pages.js) nay đổi cả `srcset` — trước chỉ đổi `src="assets/`, các bản 400w/800w trỏ
     `blog/assets/…` hỏng.
   - Sổ nguồn: **`data/anh-nguon-ngoai.json`** (tác giả, giấy phép, trang gốc). Thêm ảnh ngoài mới = thêm dòng vào sổ.
     Máy canh **R28**: ảnh trong sổ chỉ được hiện trong khung anh-nguon có đủ link trang gốc + tên tác giả + link giấy phép;
     khung anh-nguon chỉ chứa ảnh trong sổ; không làm og:image. Đã bẻ thử 3 kiểu, bắt đủ.
   - Công cụ tìm + soi ảnh (gitignore): `plans/cong-cu-anh-commons/` — `soi.js` dựng bảng xem trước theo chuyên mục/từ khoá
     Commons, `tai-goc.js` tải bản lớn + giấy phép, `xuat-nguyen.js` xuất giữ nguyên khung (`cat-khung.js` bản cũ có cắt — đừng dùng cho ảnh CC), `chen-anh-pillar.js` chèn vào blog-seo.js.
     ⚠️ Bảng xem trước từng lưu đè ảnh cùng tiền tố tên (khoá cache cắt 60 ký tự hex) — nay dùng md5 cả tên; **luôn soi lại
     bản cắt cuối trước khi dùng**, đừng tin bảng xem trước.

43. **Link KHÔNG gạch chân trên toàn site** (sếp chốt 23/09/2026). Gạch chân chỉ hiện khi rê chuột / Tab tới
   (`:hover`, `:focus-visible`). Bỏ gạch chân thì màu là thứ duy nhất tách link khỏi chữ → WCAG 1.4.1 đòi link giữa câu
   ≥ 3:1 so với chữ quanh nó, không thì phải có dấu hiệu khác:
   - Thân bài blog: màu link `#886B22` (3,02:1 so với `--charcoal`, ≥ 4,5:1 trên mọi nền trong bài) — `--gold-on-light`
     chỉ đạt 2,89:1. Chi tiết trong chú thích `.blog-post-body a` ở style.css.
   - Link giữa câu mà màu sát chữ (đầu trang Thực đơn, 2 link trang Săn tàu, tên tác giả ở byline bài blog, hàng link dịp
     trên trang chủ) dùng **chữ đậm 600** làm dấu hiệu. Link đứng riêng (có mũi tên →, nút) thì không cần.
   - Rà bằng Chrome (CDP) 12 trang chính + 25 bài blog, cả khung 412 lẫn 1366: 0 link gạch chân. Công cụ ở scratchpad
     phiên (không vào repo) — chép lại từ `plans/cong-cu-do-hieu-nang/do-eval.js` nếu cần: quét `getComputedStyle(a)`
     `textDecorationLine` của link + thẻ cha, và viền CHỈ ở dưới (nút có viền bao quanh không tính).
   → Máy canh **R29**: CSS nạp thật (`dist/style.min.css`, `dist/dip-landing.min.css`), khối `<style>` và `style=""` của
   mọi trang + mẫu bài không được có `text-decoration: underline` ngoài `:hover`/`:focus`.

44. **Mục "Cẩm nang" trên trang chủ + ảnh quán cho 7 bài index** (24/09/2026, sếp duyệt "làm đi").
   - **Vì sao**: 11/17 bài index không có link nào từ THÂN trang chủ (chỉ nav/footer); Google chỉ ~1 lượt/ngày tìm trang mới
     (memory crawl budget) và Search Console báo 15 trang "đã phát hiện – chưa lập chỉ mục". Nay `<section id="cam-nang">`
     (trước bản đồ) chia 3 nhóm, link cả 11 bài → **17/17**. Chỉ chữ, không ảnh (nằm dưới màn đầu, không làm nặng trang chủ);
     CSS `.guides-*` trong style.css, không cần critical CSS. Chữ có `data-i18n="guides.*"` — **sửa chữ thì sửa cả 2 ngôn ngữ
     trong translations.js** (bug #0); bản EN ghi "(in Vietnamese)" vì bài là tiếng Việt.
     ⚠️ **Thêm bài index mới → thêm một dòng vào Cẩm nang** — máy canh **R30** chặn bài index trong sitemap thiếu link từ thân
     trang chủ (không tính nav/footer/noscript/chú thích).
   - **Ảnh quán cho 7 bài index chưa có ảnh trong bài** (hẹn hò, setup sinh nhật, bao nhiêu tiền, lẩu mùa lạnh, món nướng, team
     building, gia đình): 14 ảnh bộ "Viết Báo", 2 ảnh/bài, chèn vào thân **pillar** trong blog-seo.js (xem #42), `<img>` thường có
     srcset 400/800/1200 + sizes (không bọc `anh-nguon`). Alt lấy nguyên bản đã viết sau khi mở ảnh. Cố ý **không** dùng 3 ảnh có
     khách thật lộ mặt đang chờ sếp về quyền ảnh (#41) và không lặp ảnh đầu bài. Kiểm Chrome 412px × 1,75: 14/14 ảnh tải được,
     chọn bản 800w. Script `plans/cong-cu-anh-commons/chen-anh-quan.js` (có chặn ảnh trôi sang mục sau; mục kết thúc bằng
     danh sách thì truyền `"</ul>"` — lần đầu cộng cứng 4 ký tự nên chèn vào giữa `</ul` và `>`, đã sửa).

45. **Giao diện "Một buổi ở Trạm" (A+C) + lớp wow chuyển động** (sếp Tuấn chốt 24–25/09/2026, lên web 25/09).
   Sếp: "nâng cấp giao diện cho hợp với vibe tiệm và Đà Lạt" → chọn ghép **A** (nền trang chủ đổi theo một buổi ở quán: chiều vàng →
   hoàng hôn ở gallery → giờ xanh → đêm nhà lồng ở TikTok/Đánh giá/Đặt bàn/FAQ/Cẩm nang) + **C** (ga tàu cổ, gỗ mộc: `.section-tag` thành
   vé tàu, nút đặt bàn biển đồng thau, nút phụ viền gỗ, thẻ trải nghiệm khấc vé, form như tấm vé, đường ray vùng ngày, dây đèn vùng đêm,
   gallery tem răng cưa). Sếp chê "chưa wow" → thêm lớp chuyển động: đèn hero chập chờn bật + **tàu hoàng hôn chạy ngang chân hero**,
   tàu nhỏ trên thanh tiến độ, gallery bưu thiếp "tung" xuống bàn, chạng vạng đồi thông + nhà lồng, đêm trăng sao/sao băng, thung lũng
   bật đèn ở khu đặt bàn, than hồng, form vé tàu. Kèm 64 mục sửa lỗi hiển thị (kế hoạch + kết quả: `plans/ke-hoach-giao-dien.json`,
   `plans/ket-qua-*.json` — gitignore).
   - **CSS nằm ở đâu:** cuối `css/style.css` có 2 khối theo thứ tự — "GIAO DIỆN MỘT BUỔI Ở TRẠM" rồi "LOP WOW". Phải giữ Ở CUỐI file
     (thắng rule gốc cùng độ đặc hiệu) và khối wow SAU khối A+C (dùng `tdcDen`, `--ve-*`, `--giay`, `--seam` của A+C). Wow của bài blog:
     `css/wow-blog-bai.css` → `dist/wow-blog-bai.min.css`, template nạp qua `{{CSS_BAI_VER}}` ngay sau style.min.css.
     Form vé trang dịp khai lại ở CUỐI `css/dip-landing.css` qua biến `--ve-*` — dip-landing nạp SAU style.min.css nên rule ở style.css thua.
   - ⚠️ **Bản thử `?inject=` KHÔNG giống production về thứ tự nạp CSS.** `plans/cong-cu-do-hieu-nang/phuc-vu.js` chèn CSS vào CUỐI `<head>`
     (đứng sau mọi file); vào style.min.css thì nó đứng TRƯỚC dip-landing.min.css và `<style>` viết tay của trang tác giả → bị đè. Đã
     dính: form vé trang dịp vẽ mã vạch đè dòng cam kết, trang tác giả mất lớp wow. Đưa bản thử vào code xong phải chụp lại trang dịp +
     trang tác giả và so computed style với bản inject.
   - ⚠️ **Lớp wow KHÔNG được chép vào critical CSS** (CRIT-NAV / CRIT-MOBILE / CRIT-EXTRA): hình tàu `--tau` (SVG có blur) không được nằm
     trên đường LCP, hiệu ứng phải bắt đầu khi style.min.css về. Chỉ màu/nền/bóng của `.btn-golden` hero + `.nav-cta` (biển đồng),
     `.navbar:not(.scrolled)` và `.hero-badge` là đã chép vào critical của index.html — đổi màu nút đồng thì sửa cả hai nơi.
   - Hero wow chiếm 6 pseudo: `.hero::before/::after`, `.hero-overlay::before/::after`, `.hero-particles::before/::after`, và animation
     của `.hero-scroll-hint` (chữ "Cuộn xuống" mờ đúng lúc tàu chạy qua — tàu và rule này phải cùng file, lệch nhịp là tàu đè chữ).
     Không animation nào trên `.hero-title` (LCP, bug #19). Mọi chuyển động chỉ transform/opacity và nằm trong
     `prefers-reduced-motion: no-preference`; bật giảm chuyển động thì đèn sáng đứng, tàu đỗ ló đầu ở mép phải.
   - Keyframe lớp wow mang tiền tố `w` (wTau, wBat…); hai keyframe trùng tên từng làm đèn hero nhấp nháy sai — đặt tên mới thì grep trước.
   - **Tàu trên thanh tiến độ quay đầu theo chiều cuộn** (sếp Tuấn 26/09/2026: "cuộn lên thì tàu quay đầu chứ không đi lùi"). Vị trí
     tàu vẫn do animation theo cuộn (`.scroll-progress::after`) hoặc bề rộng thanh (`#readingProgress` bài blog) quyết; JS chỉ gắn
     class `lui` khi cuộn lên (lệch ≥ 4px) — `initScrollProgress()` trong js/i18n.js + script thanh đọc trong templates/blog-post.html
     — và CSS đổi hình sang `--tau-lui` (khai cạnh `--tau` trong style.css). `--tau-lui` = đúng SVG `--tau` bọc nét vẽ trong
     `<g transform='matrix(-1 0 0 1 500 0)'>` (lật gương quanh tâm viewBox -90..590). ⚠️ **Sửa hình `--tau` thì sinh lại `--tau-lui`**
     theo cách đó (giải mã → bọc sau `</defs>` → mã hoá lại chỉ `%`,`<`,`>`,`#`), không thì hai chiều tàu khác nhau.
     Dải ray + tàu cao 12px, tàu rộng 150px, nằm trong **phần đệm trên 20px của `.navbar.scrolled`** (26/09: sếp thấy tàu sát chữ
     "TIỆM NƯỚNG" của logo vì đệm trên chỉ 12px → đổi `padding: 12px 0` thành `20px 0 12px`, nav đã cuộn cao 64 → 72px). Rule
     `.navbar.scrolled` có bản chép trong critical CSS của index/menu/blog/duong-di/tac-gia/404 — sửa thì sửa đủ 7 nơi; kèm
     `scroll-padding-top` (80 → 88px) ở style.css + critical index.html. Breadcrumb trang con chừa 100px nên vẫn dư (chữ ở 115px).
   - ⚠️ **Animation vùng đêm (gallery · TikTok · Đánh giá · Đặt bàn) CHỈ chạy khi section có class `dem-chay`** — `initDemKhiGan()` trong
     `js/hero.js` gắn/gỡ bằng IntersectionObserver (rootMargin 300px) khi khách cuộn gần/xa (26/09/2026). PageSpeed thật trang chủ sau đợt
     #45: FCP 1,8 s · **LCP 2,9 s · Speed Index 4,5 s** · TBT 130 ms · CLS 0 (13/09 là 98 điểm). Chia đôi bằng Lighthouse (4 vòng × 5 lượt):
     đúng `index.html` mới + CSS cũ là về như cũ; trong CSS, làm trơn nền đêm HOẶC tắt riêng các animation đêm đều kéo Speed Index
     4,9 → 3,2 s, còn bỏ mask / bỏ SVG / bỏ quầng sáng thì không. Thủ phạm: animation vô hạn + theo cuộn (wN, wB, wT, wO, wR) chạy từ lúc
     tải dù nằm tận cuối trang. **Thêm animation cho section dưới màn đầu thì gắn sau `dem-chay` (hoặc cơ chế tương tự), đừng cho chạy
     từ lúc tải.** Trạng thái tĩnh khi chưa chạy phải là trạng thái đẹp (đèn sáng, than + sao băng ẩn nhờ opacity 0 ở rule gốc).
     ⚠️ Lighthouse máy này có 2 "chế độ" (lần vẽ đầu quan sát ~1,5 s hoặc ~2,6 s) đổi ngẫu nhiên giữa các lượt, CẢ bản cũ cũng dính —
     chỉ so trong CÙNG một lượt xen kẽ và luôn kèm bản cũ làm mốc; kết luận cuối lấy từ PageSpeed thật (sếp chạy pagespeed.web.dev,
     API ẩn danh của máy này hay hết hạn mức).
   - ⚠️ **`minifyCSS` trong bundle-js.js từng xoá dấu cách TRƯỚC ":"** → `.cha :is(a,b)` thành `.cha:is(a,b)` (nghĩa khác hẳn), thẻ FAQ tối
     không lên màu. Nay chỉ bỏ cách SAU ":" (trên CSS cũ đầu ra y hệt). Cùng họ lỗi với bug #17.
   - **Lớp wow riêng của trang Blog (danh sách) + trang tác giả** (`css/wow-blog-ds.css` → `dist/wow-blog-ds.min.css`, link NGAY SAU
     style.min.css trong blog.html + trang tác giả cũ, đã gỡ 21/10/2026) — gắn 26/09/2026, sếp duyệt. Hoãn một ngày vì đo thấy LCP trang Blog 8 s;
     thủ phạm thật là ảnh thẻ bài đầu lazy lọt màn đầu (lỗi có sẵn trên bản đang chạy, xem #46), không phải trang trí. Sau khi có preload
     ảnh thẻ đầu: Chrome thật 4G chậm + CPU 4×, 5 lượt, LCP trang Blog 2,17 s (không wow) → **2,34 s** (có wow); trang tác giả ngang nhau.
     Lớp này: đèn sáng sẵn từ lần vẽ đầu, tàu lăn bánh sau 6 s (bản đầu đèn chập chờn 0,3–2 s + tàu từ 1,6 s làm khung hình đổi tới
     giây 5). ⚠️ Trang tác giả: `<style>` viết tay đã GỠ các khai báo trùng với lớp này (nền/padding hero, màu meta…) — gỡ link lớp
     wow thì phải trả lại các khai báo đó (lấy từ commit f6ba1461).
   - ⚠️ **Lighthouse cục bộ KHÔNG đủ tin để kết luận vài điểm** — cùng bản cũ, trang chủ một lượt 64 lượt sau 71; Speed Index trang Blog
     25/09 là 3,0 s, 26/09 là 4,35 s. Trace cho thấy máy này tốn ~3,8 s "Style & Layout" mỗi lượt, rơi trước hay sau lần vẽ đầu là
     điểm nhảy cả chục. Đã kết luận nhầm HAI lần: 25/09 "trang Blog tụt 83 → 76 do CSS chung" (5 lượt: 82 vs 81), 26/09 "trang chủ
     68 → 62" (Chrome thật: bản mới NHANH hơn). → Dùng **`plans/cong-cu-do-hieu-nang/fcp-ab.js` với `MANG=cham`** (Chrome thật, 4G chậm,
     CPU 4×, GPU tắt, 5–7 lượt xen kẽ, đo FCP/LCP + phần tử LCP) — ổn định hơn nhiều. Số 26/09 (LCP, trung vị): trang chủ bản cũ 2,08 s
     → bản giao diện mới 1,88 s · trang Blog 1,81 → 1,91 s · trang tác giả 2,04–2,09 → 2,28–2,37 s (tăng cả khi bỏ A+C lẫn wow — nguồn là
     đợt sửa 64 mục, chưa tìm ra, trang ít khách). Đã thử "đèn sáng sẵn, tàu chạy sau 6 s" cho hero trang chủ: không nhanh hơn (1,92 vs
     1,88 s) mà mất hiệu ứng sếp đã duyệt → hoàn tác, đừng làm lại vì lý do hiệu năng.
     Công cụ khác: `lh-ab.js` (Lighthouse xen kẽ) · `phuc-vu-ab.js` (server gzip, tham số 3 = thư mục đè để thử biến thể file) ·
     `tao-bien-the-css.js` (cắt style.css tại một khối, nén bằng chính minifyCSS). Scratchpad phiên bị xoá giữa các ngày — công cụ để `plans/`.
   - Số đo lúc lên web: CLS 0 mọi trang; Lighthouse cục bộ 5 lượt: Thực đơn 92 → 93, Sinh nhật 77 → 76, bài blog 97 = 97 (số trang chủ /
     Blog xem mục đo bằng Chrome thật ở trên — Lighthouse cục bộ nhiễu quá mức để dùng cho 2 trang đó);
     dist/style.min.css 17,8 → 28,0 KB gzip (hình SVG vẽ tay nằm trong CSS; bài blog nạp thêm wow-blog-bai 3,6 KB gzip).
     Mới kiểm bằng Chrome — **chưa thử Safari/iPhone thật**.
   - Chưa làm, chờ sếp: 23 mục ❓ trong `plans/ke-hoach-giao-dien.json` (set menu team building, "Năm thành lập 2022", chữ "nhất" H1
     trang cầu hôn, CTA đặt bàn giữa trang dịp/blog/Thực đơn/Đường đi, rút chữ nhãn dài, viết hoa nhãn nút…).

46. **Trang Blog: ảnh thẻ bài đầu lọt màn đầu → LCP 19,9 s trên 4G chậm** (tìm ra 26/09/2026, lỗi do đợt sửa #45 gây ra).
   Mục sửa A10 bỏ khoảng trống thừa giữa breadcrumb và hero → cả trang nhích lên ~100px, đỉnh ảnh thẻ đầu từ 869px lên 642px ở
   412×823, tức lọt vào màn đầu và thành phần tử LCP (67.000px² > h1 22.700px²). Ảnh đó do `js/blog-renderer.js` chèn SAU khi JS chạy
   và để `loading="lazy"` → trên 4G chậm tải xong lúc ~19,9 s. Công cụ đo chờ 12 s nên lần đo đầu KHÔNG thấy (chỉ ghi h1 1,6 s) —
   ⚠️ **đo LCP trang có ảnh do JS chèn phải chờ ≥ 20 s** (`CHO=20000` cho `fcp-ab.js`) và in cả chuỗi ứng viên (`CHI_TIET=1`).
   → Sửa: thẻ đầu `eager` + `fetchPriority="high"` (blog-renderer.js), và `generate-blog-pages.js` sinh `<link rel="preload" as="image"
   fetchpriority="high" imagesrcset imagesizes>` cho ảnh bài đứng đầu danh sách vào mốc `ANH_THE_DAU` trong `<head>` blog.html.
   ⚠️ **srcset + sizes của preload PHẢI trùng từng chữ với `buildBlogCard()`** — lệch là trình duyệt tải ảnh hai lần. Đổi lưới
   `.blog-grid` / chuỗi sizes thì sửa cả hai nơi (cộng `SIZES_THE_BAI`, xem #32).
   Sau sửa (Chrome thật, 4G chậm + CPU 4×, 5 lượt, chờ 20 s): LCP 19,9 s → **2,47 s** (phần tử LCP nay là ảnh thẻ đầu; bản trước #45
   là h1 1,8 s); ảnh tải MỘT lần, bắt đầu từ giây 0,02.

47. **141 bài blog có thanh "Đặt bàn online" dính đáy + nút chat nổi (FAB) + nút lên đầu trang** như trang chủ (26/09/2026,
   sếp hỏi "sao mấy bài blog không có"). Trước đó nút đặt bàn đầu tiên trong bài nằm ở ~89% trang (mục C05 đợt rà #45).
   - FAB: template nạp thẳng `../js/fab-contact.js?v={{JS_FAB_VER}}` (defer; vân tay do generate-blog-pages.js băm). File tự chạy:
     tự đo lường (GA4 click_zalo/click_phone + Meta/TikTok Contact), SITE_CONFIG không có thì dùng số mặc định. Bài blog KHÔNG
     có bộ đếm link gọi/Zalo chung (`initContactTracking` ở utils.js không nạp) nên không đếm đôi (bug #35).
   - Thanh đặt bàn + nút lên đầu trang: **TẠO BẰNG JS** trong script cuối template, KHÔNG viết vào HTML — chữ "Đặt bàn online /
     Setup miễn phí…" nằm trong HTML là lọt vào dấu vân nội dung (`chuHienThi` chỉ bỏ nav/footer/khối gợi ý, chữ trong `<a>` vẫn
     tính) → 141 bài bị đóng dấu "Cập nhật" + IndexNow oan. Chữ = bản dịch `sticky.*` (bài `lang="en"` dùng bản tiếng Anh).
     Hiện khi cuộn quá 600px, ẩn khi khối "Đặt bàn ngay" cuối bài (`.blog-cta-cuoi`) đang hiện (IntersectionObserver), gắn
     `body.sticky-bar-active` để FAB/nút lên đầu nhích lên (CSS sẵn ở style.css, bug #22). Chỉ đọc scrollY trong sự kiện cuộn (bug #26).
   - **Trang con (Thực đơn, Blog, Đường đi, tác giả, 4 trang dịp)** cũng có từ 26/09/2026: `js/thanh-dat-ban.js` (trong
     COMMON_FILES, gọi cuối app.js) tạo thanh + nút lên đầu bằng JS, cùng lý do dấu vân. Tự bỏ qua trang chủ (đã có
     `#stickyBookBar` trong HTML). Trang dịp dẫn tới form ngay trên trang (`#booking-form`), trang khác về `/#booking`. Ẩn thanh
     khi khối mời đặt bàn của chính trang hiện (`#booking-form` / `.menu-cta` / `.blog-cta` / `.author-cta`; Đường đi không có).
     Chữ mang `data-i18n="sticky.*"` nên bấm EN là đổi theo (trang dịp không nạp bản dịch → tiếng Việt).
     ⚠️ Chú thích đầu file ghi "TẠO BẰNG JS" — chữ **"Ằ" (U+1EB0) chỉ có ở đó**, cat-phong đã thêm nó vào 4 phông tiếng Việt
     (commit b3a98423, khách cũ tải lại ~22 KB một lần). **Đừng sửa chú thích đó thành chữ thường**: bỏ "Ằ" là phông đổi thêm lần nữa.
   - **FAB luôn mở** (26/09/2026, sếp: "để 3 nút này ra màn luôn"): fab-contact.js gắn `.fab-mo-san`, KHÔNG còn nút tròn bật/tắt
     `.fab-main` (CSS cũ của nó còn trong style.css nhưng không phần tử nào dùng). Mọi cỡ màn: nút tròn 48px chỉ biểu tượng (sếp
     chốt 26/09 "thành nút tròn đi"; tên nút hiện qua title khi rê chuột, trình đọc màn hình đọc aria-label). Footer điện thoại chừa đáy 190px.
     → Từ 04/10/2026 trên điện thoại: thanh đặt bàn hiện thì 3 nút chuyển vào trong thanh, nút lên-đầu-trang bỏ (xem #50).

48. **Giao diện mùa Noel + Tết tự bật / tự tắt theo ngày giờ Việt Nam** (sếp Tuấn "làm đi" 27/09/2026). Làm một lần, đưa lên web ở
   trạng thái "ngủ"; không ai phải push đúng ngày. Khung: **Noel 01/12 → 01/01**, **Tết 15 tháng Chạp → Rằm tháng Giêng** (2027: 22/01 →
   20/02, Mùng 1 = 06/02). Xem trước bất cứ lúc nào: **`?mua=noel` · `?mua=tet` · `?mua=tat`** (giữ trong sessionStorage `tdc-mua`).
   `node scripts/mua-le.js` in lịch 5 năm.
   - **Nguồn:** `data/mua-le.json` (khung ngày + chữ mùa trên thanh "Đặt bàn online", vi + en) · `scripts/mua-le.js` (âm lịch Hồ Ngọc Đức
     múi +7, sinh đoạn script đầu trang, ghép tàu mùa) · `css/mua-noel.css`, `css/mua-tet.css` · hình thô trong `css/mua/*.svg`.
     ⚠️ **Không chép lịch Tết Trung Quốc**: 2030 Việt Nam Mùng 1 = 02/02, Trung Quốc 03/02. R31 kiểm mốc 2026/2027/2030.
   - **Đoạn script đầu trang** (mốc `<!-- MUA:START … MUA:END -->`, ~1,6 KB) nằm ngay sau meta viewport của 151 trang: trang tĩnh do
     `toi-uu-tai-trang.js` bước 5 gắn, 141 bài qua `{{MUA}}` trong template. Nó phải đứng TRƯỚC mọi stylesheet (script nội tuyến đứng sau
     stylesheet phải chờ CSS tải xong). Ngoài mùa chỉ so vài con số rồi thôi → **0 byte tải thêm**. Trong mùa: gắn class `mua-noel`/`mua-tet`
     lên `<html>` trước lần vẽ đầu, đặt `window.TDC_MUA`, **chờ sự kiện load** rồi mới nạp `dist/mua-*.min.css` (không giành băng thông với
     ảnh LCP), nạp xong (hoặc lỗi) gắn `mua-san`. Bảng ngày chỉ phụ thuộc NĂM build → build lại trong năm không làm 141 bài đổi. Nó nằm
     trong `<script>` nên dấu vân lastmod bỏ qua (không đóng dấu "Cập nhật" oan). Không gắn cho `review-qr.html` + file xác minh Google.
   - **CSS mùa chỉ "thay áo"** các thứ lớp A+C/wow (#45) đã có: tàu (`--tau`/`--tau-lui` ghép phần trang trí `css/mua/tau-*.svg` vào tàu gốc
     của style.css — sửa tàu gốc là tàu mùa tự theo; bản quay đầu sinh bằng đúng cách lật gương của #45), đèn hero trang chủ + trang Blog
     (biến `--i`, `--bd-*`), hạt sáng hero (tuyết / cánh mai anh đào + mai vàng), icon vé `.section-tag`, dây đèn khối đặt bàn + footer,
     dây đèn đầu bài blog, băng keo gallery, trăng mục TikTok (→ sao / pháo hoa, chỉ chạy khi `dem-chay`), con dấu đỏ giữa dải đầu form vé
     (trang chủ + 4 trang dịp), dây trang trí dưới thanh nav (trang KHÔNG có dây đèn đầu trang — `:has()`; trang dịp dùng `.dip-nav::after`).
     Đã lên web 27/09/2026 (commit 412d1f64, bản 1) ở trạng thái "ngủ".
     Thanh "Đặt bàn online": Noel tới 24/12 "Đặt bàn mùa Noel · Đêm 24/12 không phụ thu", Tết tới Mùng 8 "Đặt bàn dịp Tết · Mùng 2–8 Tết
     phụ thu 10%" — đọc `TDC_MUA` ở `js/i18n.js`, `js/thanh-dat-ban.js`, `templates/blog-post.html`.
   - **Bản 2 (27/09/2026, sếp: "chưa đẹp, cần tuyết nhiều hơn, ông già Noel nữa")**:
     · ~~Tuyết rơi khắp mọi trang~~ → **ĐÃ BỎ khỏi mùa Noel 14/12/2026** (sếp Tuấn: "bỏ luôn cái tuyết rơi ở tất cả các trang của trạm";
       bản cũ ở commit da59244b, file `css/mua/noel-tuyet-*.svg` còn trên đĩa). Tuyết nhỏ trong ẢNH đầu trang chủ (`.particle`) vẫn giữ.
       **Cánh mai mùa Tết vẫn rơi khắp trang** theo cơ chế dưới đây. Cơ chế: `body::before` (lớp xa, bông nhỏ) + `body::after` (lớp gần, bông to + tinh thể, đung đưa),
       `position:fixed`, z-index 990 (dưới nav / thanh đặt bàn / nút nổi 1000), cao hơn màn hình đúng 1 ô lặp và trượt đúng 1 ô →
       lặp liền. Chỉ có khi cho phép chuyển động. Mùa Tết cùng cơ chế với **cánh mai vàng + mai anh đào**. Ô lặp sinh bằng
       `plans/cong-cu-mua/tao-svg-2.js` (hạt giống cố định). ⚠️ `body::before/::after` nay là của giao diện mùa — đừng dùng chỗ khác.
     · **Cánh hoa (Tết) rơi SAU nội dung** (sếp Tuấn 14/12/2026, sau khi thấy tuyết Noel đè quyển menu + form đặt bàn; nay chỉ còn ở
       `mua-tet.css` vì Noel đã bỏ tuyết — muốn bật lại tuyết Noel thì chép cả khối này về `mua-noel.css`): CSS mùa nâng
       mọi `.container` lên z-index 991 (`position: relative` không kèm top/left), nền các mục vẫn dưới tuyết. Ngoại lệ: container
       của `#gallery #tiktok #review #booking` (trang chủ) và `.blog-hero` mang trang trí `::before/::after` absolute bám theo cả mục
       → không đổi container, nâng các con trực tiếp; `.blog-hero` (isolation) nâng cả hero nên dải đó không thấy tuyết; `#tiktok` bỏ
       isolation trong mùa + 3 lớp sao z −1 → 0; chữ hero trang chủ / trang dịp, `.error-main` + footer 404, `.dip-nav` → 1000 (không
       thì nội dung 991 đè nav dính trang dịp). Ảnh / video đầu trang vẫn dưới tuyết (cố ý). ⚠️ **Thêm mục mới mà `.container` có
       pseudo absolute bám theo mục, hay mục có `isolation`/z-index nhốt nội dung → sửa danh sách trong
       `mua-tet.css`**, rồi kiểm bằng Chrome (`plans/cong-cu-mua/`, gitignore; chạy cùng `phuc-vu.js`): `ra-noi-dung.js` (phần tử có
       chữ/ảnh nào còn có lớp gốc z < 991) · `du-doan-dich.js` (pseudo/phần tử absolute nào sẽ đổi khung bám) · `kiem-tuyet.js` (chụp).
     · **Ông già Noel cưỡi xe tuần lộc** (`.hero-particles::after`, hình `css/mua/noel-ong-gia.svg`): điện thoại bay ngay TRÊN đoàn tàu,
       cùng chu kỳ 28s với tàu và xuất phát sớm hơn 1s → dẫn đường cho tàu (bay cao hơn thì bị địa chỉ / tên quán che vì hero-content
       z-index 3); máy tính bay cao dưới dây đèn, 17s một lượt. Thêm **ông già Noel ngồi trong cabin tàu** (tau-noel.svg), **bờ tuyết**
       dưới đường ray (lớp nền thêm cho `.hero-overlay`, gradient chép từ style.css — sửa gradient gốc thì sửa cả đây. ⚠️ ĐỪNG kéo
       cao `.hero::after` để vẽ tuyết: đổi kích thước khung có sẵn dời mép trên → đo ra CLS 0,0014), **người tuyết** đứng trên bờ tuyết
       góc trái (lớp nền TRÊN CÙNG của `.hero-overlay`, `css/mua/noel-nguoi-tuyet.svg`; tàu chạy ngang qua trước mặt — cố ý; ≥769px
       đổi `background-position/size` theo đúng 3 lớp), **mũ Noel** trên nút
       "Đặt Bàn" của thanh đặt bàn (`.sticky-book-btn::before`, mọi trang), dây kim tuyến dưới nav có tuyết.
     · Tết: **cành mai anh đào treo 2 lồng đèn** ở góc phải ảnh đầu trang chủ (`.hero-particles::after`, đung đưa). R31 nay cho
       keyframes dùng cả `translate/rotate/scale` (dạng tách của transform).
     · **Mọi nút đội mũ Noel / cài nhành mai anh đào** (sếp 27/09/2026): `.btn`, `.nav-cta`, `#zaloQuickBook`, 3 nút tròn `.fab-option`,
       `.back-to-top` dùng `::after` (đã rà 8 kiểu trang, không nút nào dùng ::after); nút Đặt Bàn của thanh dính đáy dùng `::before`
       (`::after` của nó là vòng sáng). Các nút đang static → CSS mùa thêm `position: relative` (không kèm top/left nên không dời gì;
       R31 cho phép đúng giá trị này). ⚠️ Thêm nút mới mà dùng `::after` cho việc khác thì loại nút đó khỏi danh sách trong 2 file CSS mùa.
       Thanh nav (sếp khoanh ảnh): nút EN `.lang-toggle` + nút gọi `.nav-phone` / `.dip-nav-phone` mọi cỡ màn; các mục chữ `.nav-link`
       chỉ khi nav nằm ngang (≥ 1200px — dưới đó là hàng rộng trong menu ba gạch). `.lang-toggle` vốn `overflow:hidden` (không có gì
       bên trong cần cắt) → CSS mùa mở `overflow:visible`, không thì mũ bị cắt nửa trên.
   - `style.css` cuối file giấu tàu + đèn hero khi có `mua-*` mà chưa có `mua-san`; CSS mùa đổi tên animation (`mTau`, `mBat`…) để chúng
     chạy lại TỪ ĐẦU với áo mới — không thấy bản thường rồi đổi áo giữa chừng.
   - Hình trong `css/mua/*.svg` viết thô (nháy đơn, không nháy kép); `mua-le.js hoanTatCss()` nhúng thành data URI sau khi bundle-js nén.
     Không ghi năm / con giáp lên hình — file dùng lại mọi năm. **Không vẽ nến** (#39). Con dấu không có chữ (chữ 7px không đọc được).
   - ⚠️ Chú thích trong `css/mua-*.css` cũng lọt vào bộ phông (cat-phong quét thô css/): bản đầu viết "LUẬT CỦA FILE NÀY" kéo "Ủ" vào,
     4 phông đổi — đã viết thường. `cat-phong.js` nay gom thêm chữ mùa trong `data/mua-le.json` (chữ đó nằm trong `<script>`, phần quét
     HTML bỏ qua). Kiểm bộ ký tự so với HEAD: `node plans/cong-cu-mua/so-ky-tu.js`.
   - Công cụ (gitignore): `plans/cong-cu-mua/chup.js` (chụp nhiều cảnh một phiên Chrome), `do-mua.js` (FCP/LCP/CLS/TBT xen kẽ),
     `xem-tau.js` (tàu mùa phóng to), `tao-svg.js` (sinh dây đèn / lồng đèn).
   → Máy canh **R31**: đúng 1 đoạn mùa mỗi trang, khớp bản sinh mới nhất (lịch + vân tay CSS), đứng sau viewport + trước stylesheet ·
   mốc âm lịch đúng + bảng phủ ≥ 1 năm · dist/mua-*.min.css đã ghép, không trang nào link thẳng · CSS mùa không đổi thuộc tính bố cục của
   phần tử thật, animation chỉ trong no-preference, keyframes chỉ transform/opacity · chữ mùa không có từ cấm · style.css còn luật giấu
   hero · 3 nơi đọc TDC_MUA. Đã bẻ thử 3 kiểu, bắt đủ.
   ⚠️ Chờ sếp: ~~quán nghỉ ngày nào dịp Tết~~ (xong 02/11/2026, #56: nghỉ 30/01–06/02/2027, thanh Tết đã ghi) · quán có trang trí thật
   không (có ảnh thì thay vài ảnh gallery trong mùa).

49. **Tên phường là "Xuân Trường - Đà Lạt", không phải "Xuân Trường, Đà Lạt"** (sếp Tuấn chốt 29/09/2026). Sau sáp nhập 2025
   "- Đà Lạt" là một phần tên phường; dấu phẩy là coi Đà Lạt như thành phố. Footer, Google Maps, Apple Maps, Tripadvisor,
   Instagram, TikTok vốn ghi gạch nối, còn web ghi dấu phẩy 62 chỗ (có 3 chỗ trong `llms.txt`) → đã chuẩn hoá:
   **VI** `111 Huỳnh Tấn Phát, Phường Xuân Trường - Đà Lạt, Lâm Đồng` · **EN** `111 Huynh Tan Phat, Xuan Truong - Da Lat Ward,
   Lam Dong` (khớp `site-config.js`). Schema `PostalAddress` giữ tách trường như cũ (`addressLocality: "Đà Lạt"`).
   Cùng đợt: trang chủ bỏ tự xưng "đẹp nhất" — `<title>`, og:title, twitter:title, WebPage.name = H1 ("Quán Nướng Đà Lạt View
   Đẹp — Tiệm Nướng Trạm Dừng Chill"); `Restaurant.description` = khối B của bộ bio các kênh (mô tả xoay quanh view).
   → Máy canh: R7d nay bắt thêm dạng dấu phẩy, và quét cả `llms.txt`.

50. **Rà giao diện 21 cỡ điện thoại × 19 trang** (sếp Tuấn: "kiểm tra giao diện trên tất cả loại điện thoại", 04/10/2026).
   Công cụ (gitignore): `plans/cong-cu-do-hieu-nang/kiem-dien-thoai.js` (Chrome giả lập: cỡ màn + DPR + UA iPhone/Android, cuộn hết
   trang, bấm-trúng từng dòng chữ/nút, đo tràn mép · chữ bị cắt · nút < 24px · ô nhập < 16px · ảnh hỏng/méo · menu ba gạch · phần tử
   cố định đè nhau) + `tong-hop-dien-thoai.js` (gom lỗi → danh sách máy dính) + `ghep-to.js` (ghép ảnh từng màn để soi) +
   `cls-ab-dien-thoai.js` (A/B CLS/LCP 4G chậm). Chiều cao máy = vùng trang THẤY ĐƯỢC (trừ thanh trạng thái + thanh địa chỉ), gần với
   trình duyệt trong Zalo/Facebook, nơi `100vh` = đúng vùng thấy được. ⚠️ Đừng chạy 2 lượt đo song song (8+ Chrome): máy nghẽn, công
   cụ đo nhầm trang đang tải dở.
   Đã sửa:
   - **Ảnh đầu trang chủ trên màn thấp** (iPhone SE 1–3, Galaxy S8/S9, iPhone X/mini, máy nằm ngang, Galaxy Fold): `.hero` giữ
     `height:100vh` + `overflow:hidden` + căn giữa → nội dung cao hơn màn tràn ĐỀU lên trên (địa chỉ + tên quán lấn dưới nav) và xuống
     dưới (dòng đánh giá bị cắt). Nay ≤768px: `height:auto; min-height:100vh; padding:88px 0` — đệm trên = dưới nên màn đủ cao vẫn
     căn giữa đúng chỗ cũ (iPhone 14 trước/sau trùng từng px). ⚠️ `min-height` dùng `vh`, KHÔNG dùng `dvh` (dvh đổi theo thanh địa chỉ
     lúc cuộn → khung đổi cao → mọi thứ bên dưới xô). Sửa cả `CRIT-MOBILE`. A/B 7 máy 4G chậm: CLS ≤ 0,007 cả hai bản.
   - **Menu ba gạch** (style.css + `CRIT-NAV`): `justify-content:center` đẩy phần đầu danh sách lên quá mép trên khi màn thấp — "Trang
     chủ", "Trải nghiệm" mất hẳn, không cuộn tới được; iPhone SE 1 thì "Trang chủ" nằm dưới nút EN. Nay `flex-start` + đệm trên 88px +
     `margin-top:auto` mục đầu / `margin-bottom:auto` mục cuối (đủ chỗ vẫn nằm giữa, thiếu chỗ thì cuộn từ mục đầu). Khối màn thấp đổi
     mốc `(max-width:1199px) and (max-height:500px)` — Android nằm ngang 800px, iPhone Pro Max ngang ~840px cũng dùng menu này.
     ⚠️ **Đừng quay lại `justify-content:center` cho danh sách có thể dài hơn màn** (lỗi kinh điển của flexbox: phần tràn phía trên
     không cuộn tới được).
   - **Máy nằm ngang: nút Zalo chui dưới thanh nav** (cột 3 nút cao 164px đứng trên thanh đặt bàn) → `max-height:500px` + landscape
     xếp 3 nút thành hàng ngang.
   - **Ô nhập form đặt bàn 15,2px khi iPhone nằm ngang** (bề ngang > 768px lọt khỏi khối ép 16px) → Safari tự phóng to cả trang khi
     chạm. Nay `@media (pointer: coarse)` ép 16px (trang chủ + 4 trang dịp dùng chung `.form-group`).
   - **Nav trang dịp ở màn 320–374px** (iPhone SE 1, iPhone SE/mini bật Phóng to màn hình, Android cỡ hiển thị lớn): tên quán gãy
     2–3 dòng, nav dính cao 105–155px → thu nút gọi + tên quán một dòng; < 330px nút gọi chỉ còn biểu tượng.
   - **3 nút tròn + nút lên-đầu-trang đè chữ khi cuộn trên MỌI điện thoại** (nút tròn che khoảng 40px mép phải, nút lên-đầu che đầu
     dòng bên trái; nặng nhất ở bài blog). Sếp chọn **gộp vào thanh đáy**: `fab-contact.js` gắn cụm `.thanh-lien-he` (Zalo / Gọi /
     Facebook) vào đầu `#stickyBookBar` (thanh có thể ra đời sau script → chờ bằng MutationObserver). CSS `(max-width:768px), (pointer:
     coarse) and (max-height:500px)`: thanh đã hiện (`body.sticky-bar-active`) thì nút nổi mờ đi bằng opacity/visibility (KHÔNG dời
     vị trí → không CLS), đầu trang vẫn là nút nổi; `.back-to-top` ẩn trên điện thoại; ≤ 480px ẩn chữ "Đặt bàn online / Setup miễn
     phí…" của thanh (không đủ chỗ cạnh 3 nút + nút Đặt Bàn — chữ mùa Noel/Tết trên thanh cũng ẩn theo). Máy tính giữ nguyên.
     Đo lường: event_label `thanh_dat_ban` (nút nổi vẫn `fab`), đã thử bấm: đúng 1 GA4 + 1 Meta + 1 TikTok mỗi cú.
     ⚠️ `.thanh-lien-he` phải nằm trong `CO_BO_DEM_RIENG` (js/utils.js) — R25 canh, đã bẻ thử.
     Soi lại trên web thật cùng ngày: ở khối mời đặt bàn cuối trang con (`.menu-cta`, `.blog-cta`, `.author-cta`,
     `.blog-cta-cuoi`, form `#booking-form` trang dịp) thanh tự ẩn nên nút nổi hiện lại và đè lên nút gọi / "Đặt bàn ngay" / nút gửi
     form (iPhone SE 320px; lỗi có từ trước). Nay `in-booking` của fab-contact.js theo dõi CẢ các khối đó, không riêng `#booking`
     trang chủ. ⚠️ Thêm khối mời đặt bàn mới ở trang con thì thêm selector vào cả `fab-contact.js` (in-booking) lẫn
     `thanh-dat-ban.js` (khoiMoi).
   - **"Ô form đặt bàn chồng lên nhau ở một số điện thoại"** (sếp báo cùng ngày): gốc là nút nổi + nút lên-đầu-trang nằm đè lên ô
     "Số khách" / "Yêu cầu đặc biệt" của form 4 trang dịp và form trang chủ khi máy nằm ngang — đã hết nhờ 2 mục trên. Bản thân
     form KHÔNG có ô nào chồng ô: `plans/cong-cu-do-hieu-nang/kiem-form.js` (21 máy × 6 form × cỡ chữ 100/130/160/200% bằng
     `text-size-adjust` — giống máy chỉnh chữ to / WebView Zalo-Facebook, điền giá trị dài nhất, đo mọi cặp ô/nhãn/chữ; đã bẻ thử)
     ra 0/504; đo bằng WebKit (Playwright, lõi Safari) 15 máy ra 0/90. ⚠️ WebKit bản Windows KHÔNG có ô chọn ngày (coi như ô chữ)
     và ảnh chụp `fullPage` của nó vẽ thanh dính đáy giữa trang — đừng đọc hai thứ đó thành lỗi.
   Đạt sẵn: 0 tràn mép ở mọi máy ≥ 320px · 0 nút < 24px · 0 ảnh hỏng/méo · 0 lỗi JS · bản tiếng Anh không tràn.
   Chưa sửa (ít người xem ngang): máy nằm ngang thì nav + thanh đặt bàn chiếm 33–46% chiều cao.
   Ghi nhận, không sửa: Galaxy Fold đời đầu (280px) nút ba gạch lòi 2px; `review-qr.html` (trang in nội bộ) tràn ở 280px;
   `/favicon.ico` 404 (mọi trang khai `rel=icon` nên điện thoại vẫn hiện biểu tượng). Mới đo bằng Chrome (Blink) — chưa thử Safari thật.

51. **Nâng cấp giao diện theo skill design (redesign-existing-projects + Web Interface Guidelines của Vercel)** (sếp Tuấn
   "áp dụng các skill này nâng cấp giao diện", 05/10/2026). Skill cài ở `~/.claude/skills` (memory `skill-design-ben-thu-ba`).
   Rà 6 loại trang × điện thoại/máy tính; phần lớn mục của bộ Vercel đã đạt sẵn (text-wrap, :active, skip link, focus-visible,
   alt, width/height ảnh). **Không áp các luật gu chung đá với quyết định đã chốt**: giữ phông Inter/Playfair/Dancing Script (phông
   lót chống CLS), giữ tông đồng thau, giữ icon SVG tự vẽ (tàu), không thêm thư viện, không thêm hiệu ứng hiện dần lên phần tử LCP.
   Đã làm:
   - **Emoji làm icon → SVG nét bộ Lucide** (cùng bộ trang chủ đang dùng, nét 1.8): 48 chỗ ở 4 trang dịp (thẻ đặc quyền, nhãn hero,
     nút gọi, nút gửi form, 3 bước săn tàu, ghi chú an toàn), trang đường đi, khung "Đêm ở Trạm" + dòng thưởng thẻ tàu ở trang
     chủ. Thẻ đặc quyền trang dịp nay là giấy ngà + huy hiệu đồng thau như "6 điều tử tế". Icon nội dòng dùng class `.ic-dong`
     (style.css). **Cố ý giữ emoji** trong lời khách đánh giá, trong `<option>` (ô chọn không vẽ được SVG) và trong câu ghi chú ⚠️/💡.
     ⚠️ Thêm thẻ/nút mới ở trang dịp thì dùng SVG như vậy, đừng quay lại emoji màu (tím, đen, đỏ — lạc tông cả site).
   - **Điện thoại: thẻ nằm ngang, icon trái** cho "6 điều tử tế" (≤480px) và thẻ đặc quyền trang dịp (≤600px); **khối đánh giá
     trang chủ vuốt ngang** ở ≤768px (giống khối TikTok; `role="region"` + `aria-labelledby="reviews-title"` + `tabindex="0"`
     cho bàn phím). Chiều cao ở 412px: đánh giá 2.215 → 876px, "6 điều tử tế" 1.886 → 1.365px, thẻ trang dịp 983–1.654 →
     566–1.057px. 0 tràn mép ở 320–1024px. Chỉ đổi bố cục, không đổi chữ.
   - **Hàm dấu vân lastmod bỏ qua emoji/ký hiệu hình** (`\p{Extended_Pictographic}`, `cap-nhat-lastmod.js`): không thì 6 trang bị
     đóng dấu "Cập nhật" + IndexNow chỉ vì đổi icon. Đã tính lại `data/dau-van-noi-dung.json` đối xứng trên HEAD (26/26 khớp hàm
     cũ, 23 giá trị đổi vì ★ © cũng là ký hiệu hình) → chạy thử: 0 trang bị đóng dấu.
   - Đo (Chrome thật, 4G chậm + CPU 4×, 5 lượt): trang chủ LCP 1.412 → 1.428ms (ngang), sinh nhật 4.712 → 3.908ms. seo-geo-verify
     65/65, check-facts sạch, bộ phông không đổi byte nào (chú thích CSS viết không dấu).
   Bản thử A/B: `git worktree` của HEAD phục vụ cổng 8766 bằng `phuc-vu.js`, công cụ chụp khối ở scratchpad phiên (chup-khoi.js:
   cuộn qua khối để bật hiệu ứng hiện dần rồi chụp vùng khối bằng `captureBeyondViewport`).
   - **Sửa kèm (sếp "fix đi"): thanh đặt bàn dính đáy đang ẩn vẫn bị tính CLS 0,020–0,045 lúc tải trang chủ** (có trên bản đang
     chạy, không do đợt này). Ghi nguồn từng cú xô (4G chậm + CPU 4×): nút "Đặt Bàn" lòi **1px** ở mép dưới màn hình — thanh ẩn
     bằng `translateY(100%)` nhưng vị trí ra số lẻ khi DPR 2,625/3 — và Chrome coi nút "trong màn hình" bị xô khi CSS chính về.
     Thử đẩy thanh xuống thêm 8px: 0,0274 → 0,0006 (2 lượt), xác nhận đúng thủ phạm. Sửa gốc: `.sticky-book-bar` có
     `visibility: hidden` lúc ẩn (đổi sau 0,4s để cú trượt xuống vẫn thấy), `.visible` bật lại ngay — ở `style.css` **và** khối
     CRIT-EXTRA của `index.html`. Sau sửa CLS lúc tải 7 cỡ máy: 0,0004–0,0022 (phần còn lại là chữ "Trạm Dừng Chill" đổi phông).
     Kèm lợi khả năng tiếp cận: Tab không còn lọt vào nút đang ẩn ngoài màn hình. Đã kiểm 4 loại trang (chủ, thực đơn, dịp,
     bài blog): đầu trang ẩn + không Tab được · cuộn xuống hiện + Tab được · tới khối đặt bàn ẩn · về đầu ẩn.
     ⚠️ **Ẩn phần tử cố định bằng transform ra ngoài màn hình thì kèm `visibility: hidden`** — số lẻ DPR để lòi 1px là bị tính CLS.

52. **Checklist "Kiểm toán HTML cho SEO" 12 mục (danhnolan.com/html/audit-checklist)** (rà + sửa 08/10/2026, sếp "sửa đi").
   Quét 26 URL sitemap + 151 trang, W3C Nu HTML Checker 7 trang live. Đạt sẵn, đừng làm lại: title 1 thẻ/trang, 0 trùng ·
   description/canonical/robots/heading/alt/JSON-LD (R19–R22, R26, R7c/R7e) · 151/151 trang đúng 1 `<main>`, bài trong `<article>` ·
   0 link thiếu href / `#` / `javascript:` / onclick điều hướng / `_blank` thiếu noopener · anchor text đa dạng (19 kiểu trỏ Thực đơn).
   Đã sửa:
   - **2 title > ~600px** (đo Arial 20px, ngưỡng Google cắt trên máy tính): trang săn tàu → "…View Tàu Lửa — Săn Tàu | Trạm Dừng Chill"
     (og:title + WebPage.name đổi theo) · bài view nhà lồng → seoTitle "…View Nhà Lồng — Biển Sao Thung Lũng". Hai trang này bị đóng dấu
     "Cập nhật" (title nằm trong dấu vân) — cố ý.
   - **`<th>` khai `scope`**: `ganScope()` trong generate-blog-pages.js (col trong thead, row trong tbody). Theo chuẩn HTML th trong thead
     vốn tự hiểu là tiêu đề cột → lợi ích chủ yếu là qua được công cụ kiểm. Chỉ thêm thuộc tính → 0 bài bị đóng dấu.
   - **`<section>` không tiêu đề**: dải mời đặt bàn trang tác giả → `<div>`; trang Đường đi đổi 2 nhãn sẵn có "Video hướng dẫn đường đi" /
     "Bản đồ vị trí quán" từ `<div class="section-label">` thành `<h2>` — chữ không đổi nên không bị đóng dấu, computed style khớp từng
     thuộc tính ở 412 + 1366px (không có rule h2 toàn cục nào; `.section-label` khai đủ cỡ/đậm/margin).
   - ⚠️ **`<noscript><img>` của Meta Pixel nằm trong `<head>`** → trình phân tích HTML (khi tắt JS) đóng head ngay tại đó, và Google ghi
     "gặp img/iframe trong head là ngừng đọc các thẻ phía sau". Hiện VÔ HẠI: title/canonical/robots/description đứng TRƯỚC ở cả 151 trang;
     sau nó chỉ còn JSON-LD (Google đọc cả trong body). Không dời pixel; thay vào đó **R32 mục (a)** chặn ai thêm thẻ SEO xuống dưới nó.
   Cố ý KHÔNG làm: `<caption>` cho 30 bảng (Google không ghi caption là điều kiện Featured Snippet — đó là lời bài viết; heading ngay trên
   bảng đã nêu tên bảng; thêm chữ là ~14 bài bị đóng dấu) · lỗi W3C về `role` trên bảng `.bang-the` (cần vì display:block làm mất nghĩa
   bảng, #45/25/09) · gtag `type="text/plain" data-tdc-lazy` (pixel hoãn bật) · `#modalZaloBtn` rỗng chữ (#47) · 6 thẻ đánh giá `<article>`
   không heading (W3C chỉ cảnh báo).
   → Máy canh **R32**: (a) title/canonical/robots/description/hreflang đứng trước phần tử không hợp lệ đầu tiên trong `<head>` (kể cả
   noscript chứa img) · (b) mọi `<th>` có scope · (c) mọi `<section>` có h1–h6 của CHÍNH nó (không tính section con) hoặc aria-label.
   Đã bẻ thử 5 kiểu, bắt đủ. Khối mới không cần tiêu đề → dùng `<div>`, đừng dùng `<section>`.
   - ⚠️ **Dấu vân lastmod từng phụ thuộc bản Node — ĐÃ SỬA GỐC 08/10/2026.** Hàm `chuHienThi` (#51) lọc emoji bằng
     `\p{Extended_Pictographic}`, mà tập này đổi theo bản Unicode của Node: Node 22.15 máy này (Unicode 16) coi ★ U+2605 cùng ~690 ký
     hiệu là emoji, Node 20.20 của CI (Unicode 17 — bản MỚI hơn, đã thu hẹp tập) thì không → trang có sao đánh giá ra hai dấu vân.
     Hậu quả đã xảy ra: #51 tính lại dấu vân bằng Node 22, chạy thử báo "0 trang", bot vẫn đóng dấu "Cập nhật 05/10/2026" + IndexNow
     oan cho 10 trang (commit e39761f4). Sửa: hằng `KY_HIEU_HINH` trong `cap-nhat-lastmod.js` VIẾT CỨNG đúng tập Unicode 17 mà CI đã
     dùng (156 dải, 2.848 ký tự + U+FE0F/U+200D, đặt GIỮA `chuHienThi` và `dauVan` vì R13c/R13e cắt đoạn đó ra chạy). Kiểm: Node 20 lẫn
     22 đều khớp tập Unicode 17 từng mã, 26/26 dấu vân khớp số đang lưu, chạy thử bot 0 trang → không phải tính lại file dấu vân.
     Máy canh **R13e** nay chặn `\p{…}` trong hàm (quét sau khi bỏ chú thích) + kiểm icon emoji không đổi dấu vân; bẻ thử 2 kiểu, bắt đủ.
     Muốn chắc như CI thì vẫn chạy được `npx -y node@20 scripts/cap-nhat-lastmod.js --kiem-tra` (npx tải được node@20 trên máy này).

53. **Trang thống kê truy cập `/quan-tri/` — chức năng của web, chép từ `xomleo.vn/quan-tri/`** (sếp Tuấn hỏi 16/10/2026).
   Trước đó số GA4 chỉ đọc được bằng `scripts/do-khach-vao-web.js` (cần chìa khoá service account, máy này không có).
   - **Kiến trúc** (giống Xóm Lèo, dựng cùng ngày): `quan-tri/index.html` gửi `fetch` POST `text/plain` (không preflight) tới một
     web app Apps Script RIÊNG (`docs/thong-ke/Code.gs`, chạy với tư cách chủ quán, quyền "Bất kỳ ai") → `AnalyticsData.batchRunReports`
     (2 lô × ≤ 5 báo cáo) + `runRealtimeReport`. Cách cài: **`docs/thong-ke/HUONG-DAN.md`**.
   - **Mật mã `MAT_MA` + `GA4_PROPERTY_ID` nằm ở Script Properties, KHÔNG ở code** (repo công khai). So qua SHA-256, khoá 15 lần sai /
     15 phút cho cả script, số kỳ lưu tạm 15 phút, số thời gian thực 60 giây. `kiemTra()` tự tìm property có luồng `G-2VFBZDY6CD`.
   - ⚠️ **Đừng dán Code.gs vào dự án Apps Script nhận đơn đặt bàn** (`AKfycbz46uJ…`): thêm dịch vụ Analytics là phải cấp quyền lại +
     triển khai bản mới, lỡ tay là đơn rớt.
   - **Khác bản Xóm Lèo:** sự kiện theo `docs/do-luong.md` mục 3 (`conversion_event_submit_lead_form` = đặt bàn thành công, `click_phone`,
     `click_zalo`, `click_facebook`, `click_directions`); thêm 2 mục **"Đơn đặt bàn đến từ đâu" / "Đơn gửi từ trang nào"** (lọc đúng sự kiện
     đơn); `nhomNguon()` theo `docs/UTM-CONVENTION.md` (google|bing/referral = hồ sơ bản đồ, 5 báo PR = "Báo chí", tách quảng cáo trả tiền
     theo nền tảng); **máy đăng nhập được tự đánh dấu nội bộ** (`localStorage tdc_noi_bo=1`, cùng khoá với `?noi_bo=1` của
     `lazy-tracking.js`) — chỉ khi đăng nhập tay, có nút "Đếm lại lượt xem của máy này"; không CSP-hash vì site không dùng CSP (trang có
     CSP riêng chỉ mở `connect-src` tới script.google.com / googleusercontent.com); `referrer: no-referrer`.
   - Trang: `noindex, nofollow`, không GA4/pixel, không trong sitemap, không link từ đâu, **không đoạn giao diện mùa** (`trangCanMua()` trong
     `mua-le.js` bỏ qua `quan-tri/`). Phông tự khai `@font-face` trỏ `/assets/fonts/` (build gắn `?v=`). Link trang trong bảng chỉ nhận đường
     dẫn `/…` — chặn `//miền-lạ` vì GA4 nhận hit giả từ bất kỳ ai biết mã đo.
   - `DIA_CHI_MAC_DINH = ''` trong `quan-tri/index.html`: sếp gửi URL `/exec` thì điền vào đây rồi push — từ đó máy nào cũng chỉ cần mật mã.
   - Đã thử 16/10: `Code.gs` trong Node `vm` với GA4 giả 13/13 ca · trang trong Chrome (Apps Script giả qua CDP Fetch, mọi tên miền khác
     chặn ở DNS) 30/30 ca, 0 lỗi JS, 0 request ra ngoài, không tràn ngang 390/1280px · build: 8 phông + `sw.js` không đổi byte nào.
   → Máy canh **R27 mục (d)**: `quan-tri/index.html` không được nạp pixel / GA4 / `lazy-tracking` và phải giữ `noindex, nofollow`
   (luật chỉ bắt thẻ `<script src>` thật — chữ "lazy-tracking" trong chú thích từng làm nó báo nhầm). Bẻ thử 2 kiểu, bắt đủ.
   Chưa làm: Search Console (Apps Script không có dịch vụ sẵn, phải tạo dự án Google Cloud riêng).

54. **Answer-first cho bài index + số GSC tháng 9** (02/11/2026 — sếp gửi chùm bài SEO về AI Mode / NovaVerb / John Mueller rồi "làm đi").
   - **Answer-first**: AI Mode / AI Overviews trích đoạn nằm ngay dưới tiêu đề mục. Rà bằng mắt 157 mục H2 của 17 bài index:
     3 mục nhảy thẳng H2 → H3, không có câu dẫn (`da-lat-ve-dem-di-dau` "8 hoạt động", `dac-san-da-lat-mua-ve` "10 đặc sản",
     `lich-trinh-da-lat-3-ngay-2-dem` "Ngày 1") + 3 mục có đoạn mở nhưng không trả lời tiêu đề (`cam-trai-da-lat` "Năm khu vực"
     chỉ có câu miễn trừ, `da-lat-mua-nao-dep-nhat` "Mùa nào ăn nướng ngắm tàu" không nói mùa nào, `an-nuong-da-lat-bao-nhieu-tien`
     "Gọi sao cho tiết kiệm" chỉ có câu dẫn vào danh sách). Chèn 6 đoạn mở (1–2 câu, chỉ dùng dữ kiện đã có trong chính mục đó)
     vào thân pillar trong `blog-seo.js` — chèn `<p>` MỚI, không sửa câu cũ, để khoá dịch cũ còn nguyên (#25, #42).
     Mục "so sánh với quán khác" cố ý để nguyên câu dẫn vào bảng: bảng là câu trả lời.
   - ⚠️ **Sửa chữ bài index = dịch 6 thứ tiếng ngay trong cùng đợt**, không thì R33 đỏ và trang dịch hiện tiếng Việt. Quy trình
     đã chạy trọn: build → `--xuat` 6 mã → tự dịch (tra `data/ban-dich/<mã>.json` để dùng đúng tên món / địa danh đã chọn:
     金溪 = Suối Vàng, 斋玛 = Trại Mát, Cầu Đất / Xuân Trường giữ tiếng Việt…) → `--kiem` → `--nap` → `node scripts/dich-trang.js`.
     Bộ kiểm "còn nhiều chữ tiếng Việt" đếm theo khoảng trắng nên câu tiếng Trung giữ ≥ 3 địa danh Việt là bị chê — dùng tên Hán
     đã có trong từ điển, đừng chèn dấu cách để lách.
   - Máy canh **R34**: trong `<article class="blog-post-body">` của bài index, thẻ đầu tiên sau mỗi `</h2>` phải là `<p>` ≥ 15 chữ
     (bỏ `section.blog-faq`; "Gợi ý cho bạn" + CTA nằm ngoài article). Chỉ đo CẤU TRÚC — đoạn mở có trả lời đúng tiêu đề không là
     việc đọc bằng mắt; cố ý không thêm luật "câu dẫn vào danh sách" vì "Quán mở cửa từ 15:00… khung 15:00–17:00 là hợp lý nhất:"
     cũng bị bắt oan. Bẻ thử trên HTML cũ: bắt đúng 3 mục H2 → H3. Sau sửa: 106 mục / 17 bài, ngắn nhất 16 chữ.
   - **Số GSC tháng 9 đọc từ Gmail 02/11** (thư `sc-noreply` 06/10): **442 lượt nhấp · 8,4K hiển thị** — so T8 793 / 12,9K là
     **−44% / −35%**. Top trang: chủ 202 (T8 430) · menu 160 (277) · săn tàu 55 (76); truy vấn vẫn toàn tên quán nhưng
     "tiệm nướng trạm dừng chill" 119 → 58. Google Ads cùng kỳ KHÔNG giảm (lượt nhấp 6.631 → 6.138 → 7.561 T8/T9/T10, chi tiêu tăng).
     🟡 Nhấp lẫn hiển thị tên quán cùng giảm → nghiêng về nhu cầu giảm (tháng 9 mưa nhiều nhất năm) hơn là mất hạng; PMax có thể
     hứng bớt nhấp tên quán — chỉ GSC (hiển thị theo truy vấn) phân xử được. Thư T10 chưa về (02/11). Quyết định **123 bài noindex**
     (memory `spam-update-2026-08-phoi-nhiem`) vẫn chờ sếp — nay đã có số để chọn A/B/C.

55. **Trang Chính sách dữ liệu `/chinh-sach-du-lieu/` + dòng đồng ý dưới 5 form** (02/11/2026 — sếp "đưa lên hết đi", rồi chốt
   qua 4 câu hỏi: KHÔNG dùng SĐT khách nhắn khuyến mãi · xin đồng ý bằng dòng chữ "bấm gửi = đồng ý", không ô tick · giữ thông tin
   đặt bàn 12 tháng · email lienhetramdungchill@tramdungchill.vn, trả lời trong 7 ngày. Chưa có tên hộ kinh doanh / MST → trang
   ghi tên quán; sếp gửi thì thêm vào mục 1).
   - **Trang** `chinh-sach-du-lieu/index.html`: vỏ chép y khuôn `duong-di/` (critical CSS phông lót + CHU-NHANH → là bản chép thứ 7,
     đã thêm vào `FILES` của kiem-phong-lot.js; CSS đồng bộ; preload 8 phông; WebPage + BreadcrumbList viết tay, KHÔNG FAQ).
     Đăng ký ở 5 chỗ: `generate-nav.js` targets · `generate-footer.js` targets + link `footer.policy` trong cột "Liên kết" (href
     tuyệt đối `/chinh-sach-du-lieu/` để navItem giữ nguyên, dich-trang tự trỏ bản cùng tiếng) · `generate-blog-pages.js`
     staticPages (sitemap, yearly, 0.3) · `seo-geo-verify.js` EXPECTED R7c · kiem-phong-lot FILES. Mốc MUA / `?v=` / dns-prefetch
     do toi-uu-tai-trang tự gắn (quét mọi .html) — không phải làm tay.
   - **Dòng đồng ý** `<p class="form-dong-y">` ngay dưới nút gửi của 5 form: trang chủ mang `data-i18n="booking.form.consent"`
     (khoá vi + en trong translations.js, bug #0), 4 trang dịp chữ cứng (team-building đặt trước `.form-hint` vì form đó không có
     `.form-trust`). CSS `.form-dong-y` cuối khối `.form-trust` trong style.css. Trang chủ + 4 trang dịp bị đóng dấu "Cập nhật" — đúng.
   - **Dịch 6 thứ tiếng** 37–38 câu/thứ tiếng (trang + dòng đồng ý + nhãn footer), nạp cùng đợt. Trang nước ngoài: "Zalo" → WhatsApp,
     "nhóm Zalo của nhân viên" → "group chat của đội đặt bàn" (R33 cấm chữ Zalo), địa chỉ giữ tiếng Việt trừ bản Anh, số `+84 989 765 070`
     (bộ kiểm coi là cùng số với 0989.765.070). Title zh/ja ≤ 32 chữ nên dùng "Trạm Dừng Chill" thay tên đầy đủ.
   - ⚠️ **Build trên máy khác máy sếp làm 8 file .woff2 đổi byte dù bộ ký tự KHÔNG đổi** (`plans/cong-cu-mua/so-ky-tu.js` báo "mới:
     không, mất: không" — subset-font ra byte khác giữa hai máy). Đã `git checkout -- assets/fonts/` để khách khỏi tải lại ~115 KB phông
     vô ích. ⚠️ Làm vậy SAU `bundle-js` thì phải chạy lại `generate-blog-pages.js` thêm MỘT lần: lần đầu nó băm CSS trước khi
     toi-uu-tai-trang gắn lại `?v=` phông vào CSS → 141 bài trỏ vân tay CSS cũ (máy canh "Link CSS kèm vân tay" bắt được).
   - Nháp gốc + quyết định của sếp: `docs/nhap-chinh-sach-du-lieu.md` (đã đổi trạng thái "ĐÃ ĐĂNG"). Em không phải luật sư — câu
     "Luật Bảo vệ dữ liệu cá nhân năm 2025 (hiệu lực 01/01/2026)" là theo hiểu biết tới 06/2026, sếp nên nhờ người có chuyên môn
     đọc lại mục 7 một lần. Đổi chữ trang này = dịch lại 6 thứ tiếng (#54).

56. **Nghỉ Tết 2027: 30/01 (23 tháng Chạp) → hết 06/02 (Mùng 1), mở lại Mùng 2 (07/02)** — sếp Tuấn chốt 02/11/2026 ("30/1 (23 tết) - 6/2 (m1 tết)
   nghỉ tết"); "mở lại Mùng 2" là em suy từ khoảng nghỉ + phụ thu Mùng 2–8, sếp chưa nói khác. Nguồn chuẩn: `facts.json` → `nghiTet`.
   Web trước đó hứa "mở tất cả các ngày, kể cả cuối tuần và lễ" ở 7 FAQ và không nói gì về nghỉ Tết (#48 chờ đúng câu này).
   Đã sửa 12 chỗ, tất cả mang chữ **"Tết 2027"** để grep gỡ sau Tết:
   - **Chặn ngày trong form**: `js/booking.js` (sau khối thiếu trường) và script inline 4 trang dịp so chuỗi `YYYY-MM-DD` của ô date với
     `'2027-01-30'…'2027-02-06'` → toast / alert `notify.nghiTet` + focus ô ngày. `min` của ô date không chặn được khoảng giữa nên phải
     kiểm lúc gửi. ⚠️ App nhận đơn (app.tramdungchill.vn, repo riêng) và GBP chưa biết lịch nghỉ — việc của sếp.
   - **Ghi chú 🧧 dưới ô ngày** của 5 form (`booking.form.date.note` vi+en ở trang chủ, chữ cứng ở 4 trang dịp).
   - **FAQ giờ mở cửa**: index `faq.a2` (HTML + translations vi/en + JSON-LD), menu, duong-di, 4 trang dịp — thêm câu "Riêng Tết 2027…"
     vào cùng chuỗi nên JSON-LD khớp text luôn (sync-faq-schema.js chạy lại vẫn 54 câu khớp). 2 bài gốc tiếng Anh thêm "(closed for Tết…)".
     `llms.txt` thêm trong ngoặc.
   - **Thanh đặt bàn mùa Tết** (`mua-le.json` sticky.sub): "Nghỉ 30/01–06/02 · Mở lại Mùng 2, phụ thu 10% tới Mùng 8" — hiện từ 15 tháng Chạp
     (22/01/2027) tới Mùng 8 theo cơ chế #48; sau 06/02 vế "nghỉ" là chuyện đã qua, chấp nhận được.
   - **Dịch**: 9 câu vi + 3 câu en-gốc × 6 thứ tiếng. Mẹo giữ bộ chữ số khớp: không viết "07/02" trong bản dịch khi bản Việt ghi "Mùng 2"
     (thêm số 07 là bộ kiểm báo lệch) — dùng "2nd day / 初 2 / 2일째 / 2 日目 / 2-го дня / วันที่ 2". Ghép câu Tết vào BẢN DỊCH CŨ của
     đoạn FAQ (tra `data/ban-dich/<mã>.json` bằng chuỗi con) chứ không dịch lại cả đoạn — giữ giọng đã soát.
   - ⚠️ **Sau 06/02/2027 (hoặc khi sếp báo lịch Tết sau)**: grep "Tết 2027" + "2027-01-30" + "🧧" rồi gỡ / đổi ngày ở: booking.js,
     4 trang dịp (script + ghi chú), index.html + translations.js (date.note, faq.a2, notify.nghiTet), menu/duong-di/dip FAQ, blog-seo.js
     (2 bài EN), llms.txt, mua-le.json, facts.json. Gỡ xong phải dịch lại các câu đổi (R33). Roadmap tuần 4 (Tết 2027) nhớ việc này.

57. **Nội dung nguyên bản: số đo hóa đơn thật + VideoObject video đường đi** (11/11/2026, sếp "làm đi" sau khi được báo đối thủ
   có thể đoán lượng khách từ số này). Bài `an-nuong-da-lat-bao-nhieu-tien` thêm mục "Khách thật chi bao nhiêu? Số đo từ 17.455
   hóa đơn" — số lấy đúng `facts.json` → `_veGiaNguoi`, đo lại thì sửa cả facts.json lẫn mục này (và dịch lại 6 thứ tiếng).
   - ⚠️ **Đếm hóa đơn thì viết "N hóa đơn", đừng viết "trên/hơn/khoảng N bàn"**: check-facts coi dạng đó là SỨC CHỨA quán
     (chuẩn 250 bàn). ⚠️ Câu nhắc Tết mà có "không phụ thu / no surcharge" phải kèm "10%" hoặc "Mùng 2–8" — R8r bắt cả bản dịch EN.
   - Trang Đường đi: khối `VIDEO_JSONLD` **sửa tay** cho YouTube `KaivEzo606E` (kênh @TramDungChill của quán) — số đọc từ trang
     YouTube công khai (tiêu đề, ngày đăng, `PT0M42S`, ảnh bìa oEmbed). Thay video thì đọc lại. JSON-LD tính vào dấu vân lastmod.
   - Chưa có lời thoại / lộ trình bằng chữ (việc treo từ #25): phụ đề chỉ có bản tự động, không tải được một cách chính đáng —
     **chờ sếp gửi lộ trình**. Mô tả video trên YouTube còn ghi "Phường 11 … 67000" (địa chỉ cũ) — sếp tự sửa trong YouTube Studio.
58. **Rà schema toàn sitemap + bot ngày sửa đứng 5 ngày** (20/11/2026 — sếp gửi bài Novaverb "7 loại Schema đúng/sai", rồi "sửa cả 2
   lỗi luôn rồi push"). validator.schema.org 0 lỗi, R7c/R7e đạt, mà rà nghĩa cả 208 URL vẫn ra 2 lỗi thật:
   - **42 trang thiếu `twitter:card`** (4 trang dịp + `duong-di/` + `chinh-sach-du-lieu/` × 7 thứ tiếng). Chỉ thêm `twitter:card`:
     thiếu `twitter:title/description/image` thì X tự lấy `og:*`. ⚠️ Đừng thêm `twitter:title`/`twitter:description` cho "đủ bộ" —
     dấu vân lastmod tính mọi meta có chữ title/description → 6 trang + 36 bản dịch bị đóng dấu "vừa cập nhật" oan.
   - **`serviceType` của Service trên 24 trang dịp dịch còn tiếng Việt** — khoá không nằm trong `KHOA_JSON_DICH` (dich-trang.js), đã thêm.
     Khác với `#restaurant` (mô tả quán, tên Menu, review) trên trang dịch: cái đó CỐ Ý giữ tiếng Việt (bug #11, `THUC_THE_CHUNG`).
   - Báo nhầm khi rà (đừng "sửa"): 49 câu FAQ "lệch" chỉ khác dấu cách/link; node gốc `CreativeWork` ở trang dịp là validator gán kiểu
     cho `isPartOf {"@id"}` trơn; tên món tiếng Việt kèm giải nghĩa trong bản dịch là cố ý; headline 112 ký tự — Google đã bỏ trần 110.
   - **Bot `cap-nhat-lastmod` đỏ từ 15/11 tới 20/11** (5 lần push, không commit ngày, KHÔNG báo IndexNow trang nào): 4 bài Noel là bài
     THƯỜNG trong `blog-data.js` mà đang index, không có khối pillars → không có chỗ ghi ngày → script `loi()`. Sửa: bài thường khai
     `_dateModified` trong khối của nó (generator đọc `article._dateModified || article.date`), bot ghi vào đó; trang MỚI vào sitemap
     đã tự khai ngày thì GIỮ ngày đó, chỉ lập dấu vân + báo IndexNow (bản cũ đóng dấu ngày bot chạy được → 4 bài Noel thành "20/11").
     → **Thêm bài thường mà cho index thì phải có dòng `_dateModified: "<ngày đăng>",` ngay dưới `date:`.**
   → Máy canh: **R35** (mọi URL sitemap có `twitter:card` · chuỗi schema trang dịch giống y bản tiếng Việt mà còn chữ Việt = khoá bị
     bỏ sót) và **R36** (mọi bài index có ô ngày cho bot, dò bằng đúng regex ranh giới khối của bot) trong `seo-geo-verify.js`.

59. **Schema hợp lệ mà sai QUAN HỆ thực thể** (03/12/2026 — sếp gửi bài "Person/ProfilePage, ví dụ Hàn Mặc Tử", "làm đi").
   Bộ kiểm 70/70 PASS mà rà nghĩa 215 URL vẫn ra 2 lỗi:
   - **Thực đơn khai ngược chiều**: `Menu.mainEntity → Restaurant` = "thực đơn này chủ yếu mô tả về quán". Nay
     `Menu.publisher → #restaurant` (chỉ @id + tên + url, bỏ bản chép địa chỉ/giờ/giá — bug #11) trong `generate-menu.js`,
     và `Restaurant.hasMenu` ở index.html mang `@id` `/menu.html#menu` (trước không có → 2 thực thể Menu rời nhau).
     ⚠️ Đừng quay lại `mainEntity` cho Menu.
   - **`wordCount` bản nguồn chép sang 130 bài dịch** (bản tiếng Trung khai 1.547 từ) → `dich-trang.js` bỏ khoá này trên trang dịch.
   - Đúng sẵn, đừng "sửa": BlogPosting.author = quán (không tên người, #16) · Review.author = Person người viết đánh giá ·
     VideoObject.publisher = quán (TikTok/YouTube của quán) · ảnh Wikimedia không khai là của quán.
   - Chưa làm (để sau Core Update): Service ở 4 trang dịp không `@id`, WebPage không `mainEntity`.
   - Dấu vân lastmod: thêm cặp khoá–URL (`"@id"`) KHÔNG đổi dấu vân; đổi tên khoá thì CÓ → lượt này chỉ trang Thực đơn bị đóng dấu.

60. **Nút Zalo trên web mở Zalo OA, không mở số cá nhân nữa** (15/12/2026 — sếp chốt "Đổi dẫn về Zalo OA đi"). Mọi nút Zalo trang
   tiếng Việt: nút nổi + thanh đáy (`fab-contact.js`), "Đặt nhanh qua Zalo", hộp thoại sau khi gửi đơn, 4 trang dịp, trang Đường đi,
   chân trang. Trang nước ngoài vẫn WhatsApp. 0989.765.070 vẫn là số GỌI.
   - **Nơi ghi mã OA**: `SITE_CONFIG.contact.zaloOa` (JS + chân trang đọc) · `ZALO_OA` trong `scripts/ngon-ngu.js` (máy sinh trang dịch) ·
     ghi thẳng ở index.html, `duong-di/`, script 4 trang dịp, mã dự phòng trong `js/booking.js` + `js/fab-contact.js`. Đổi OA thì sửa hết,
     R25(f) báo chỗ còn lệch.
   - ⚠️ **Link TRƠN, đừng thêm `?text=`**: Zalo mở ô chat trống dù link có `?text=` (sếp thử trên điện thoại 11/12/2026) → câu chào + tag
     nguồn (`#tt_main`, `#gmb`…) gắn vào link Zalo trước đây chưa từng tới tay nhân viên. Khách từ kênh nào: xem GA4 `click_zalo`.
     WhatsApp thì điền sẵn được, nên trang nước ngoài giữ câu chào + tag.
   - ⚠️ **Nhắn qua OA thì quán không thấy số điện thoại khách** → lời trong hộp thoại nhờ khách nhắn KÈM số điện thoại. Sửa lời thì giữ ý
     này ở đủ chỗ: index.html, `js/booking.js`, `data/translations.js`, 4 trang dịp (+ khoá câu trong `data/ban-dich/*.json`).
   - Nhãn chân trang "Zalo Trạm Dừng Chill" do `generate-footer.js` sinh; `lienHeNuocNgoai()` đổi NGUYÊN CỤM đó thành "WhatsApp +84 989 765
     070". Đổi nhãn mà quên `NHAN_ZALO_CHAN_TRANG` là chân trang nước ngoài mất số.
   - 4 trang dịp: `dich-trang.js` đổi đúng chuỗi `'https://zalo.me/<mã OA>'` trong script thành link WhatsApp kèm tin → đừng viết kiểu khác.
   - Cố ý KHÔNG đổi: câu chữ "nhắn Zalo 0989.765.070" trong bài viết / FAQ / chính sách dữ liệu (số đó vẫn trả lời Zalo) ·
     `SITE_CONFIG.contact.zaloNumber` (máy khách còn lưu JS cũ vẫn đọc) · nút chia sẻ `zalo.me/share`.
   - Máy tính chưa cài Zalo: link số cá nhân bắt đăng nhập mới nhắn được; link OA ra trang công khai có mã QR + nút Nhắn tin.
   → Máy canh: **R25(f)** (trang Việt + js + dist), **R33(d)(h)** (trang nước ngoài, soi cả script), `kiem-do-luong-live.js` (nút + tab mở
     đúng link; nay chọn nút Zalo bằng cách dò đúng chỗ bấm được — trước bấm nhầm cụm nút nổi đang ẩn, trang dịp báo trượt oan).

61. **Gửi form xong không báo "thành công" nữa, mà báo "Còn một bước: nhắn quán trên Zalo"** (17/12/2026 — sếp chốt theo ý nhân viên tư
   vấn; web Xóm Lèo đổi cùng ngày). Trước đó khách đọc "thành công, quán xác nhận trong 15 phút" rồi ngồi chờ, trong khi bàn chưa ai xem:
   quán cần khách nhắn để xem bàn, gửi định vị và nói chuyện thêm.
   - **Câu chuẩn**: quán đã nhận thông tin nhưng bàn **chưa được xác nhận** → nhắn quán một câu **kèm số điện thoại vừa điền** (#60) →
     trong giờ mở cửa (15:00–23:00), quán **trả lời** trong vòng 15 phút. Khách nhắn trước, quán trả lời sau.
   - **Chỗ đang dùng câu này**: hộp thoại trang chủ (index.html + `js/booking.js` + `data/translations.js`, ba nơi phải cùng một câu), dòng
     dưới tiêu đề form, 2 dòng cam kết, FAQ đặt bàn (chữ trên trang + JSON-LD), 4 trang dịp (`alert` + chữ quanh form), bản dịch 6 thứ
     tiếng. Trang nước ngoài có tin WhatsApp điền sẵn nên lời dặn là "bấm Gửi trong WhatsApp".
   - Dấu ✓ đổi thành bong bóng chat (JS điền, `.modal-icon` trong HTML để trống); tiêu điểm luôn ở nút nhắn quán.
   - **4 trang dịp: đơn lưu được mà cửa sổ Zalo bị chặn cũng chuyển thẳng sang Zalo** (trước chỉ làm khi đơn rớt) — không thì khách được
     bảo "nhắn quán" mà không có chỗ bấm.
   - **Hộp thoại phải cuộn được**: `.modal` dùng `overflow-y: auto` + `.modal-content { margin: auto }`, ĐỪNG trả lại `align-items: center`
     (hộp cao hơn màn hình là mất phần đầu, cuộn cũng không tới). Bản cũ ở 375×553 (iPhone SE còn thanh Safari) đã tràn 34px mỗi đầu;
     lời mới dài hơn nên ban đầu mất cả tiêu đề lẫn nút Đóng. Nay bớt lề ở ≤480px. Đo bằng đơn giả, 7 thứ tiếng × 390×664 · 375×553 ·
     360×640 · 1440×900: hiện trọn, nút chính 1 dòng. Sửa lời dài thêm thì đo lại.
   - **Đã chốt KHÔNG làm, đừng đề xuất lại**: form tự báo "hết bàn" theo ngày · mời khách "cứ ghé thẳng". Sếp muốn khách nhắn để quán còn
     nói chuyện với khách.
   - **Khách để số nước ngoài ở trang tiếng Việt → sang WhatsApp, không sang Zalo** (cùng ngày, đợt 2). Khách Malaysia, Singapore, Ấn Độ…
     ít ai có Zalo, tin Zalo quán tự gửi cũng không tới số nước ngoài → "nhắn quán trên Zalo" là ngõ cụt với họ. `booking.js` nhận ra nhờ
     `kqSo.loai === 'quocte'` (`js/so-dien-thoai.js`). Hộp thoại nói tiếng Việt + một câu tiếng Anh, lời viết thẳng trong
     `moHopThoaiDatBan(…, soNuocNgoai)`: KHÔNG thành khoá bản dịch (trang dịch đã có lời WhatsApp riêng), kiểu chữ ghi ngay trong câu (thêm
     vào style.css là đóng dấu lại hơn trăm bài blog). 4 trang dịp tiếng Việt cố ý chưa làm: chưa có đơn số nước ngoài nào từ đó.
   - ⚠️ **Nút trong hộp thoại: `href` phải TRƠN, đừng gắn lại `?text=`.** Tin WhatsApp điền sẵn có tên + số khách, mà pixel Meta
     (`SubscribedButtonClick`) và TikTok (`Click`) tự chép `href` của nút vừa bấm. Nên lúc bấm, `booking.js` mở link đủ tin bằng một thẻ
     `<a>` không gắn vào trang: pixel không thấy, trình duyệt vẫn coi là cú bấm link. Áp dụng cả trang nước ngoài.
   - Cố ý giữ nguyên: bài blog + llms.txt ("quán xác nhận qua Zalo trong khoảng 15 phút") · nút "Đặt bàn ngay" · thanh đáy "Phản hồi
     15 phút" · câu chữ khi đơn CHƯA lưu được (#35).
   - Sửa kèm: 3 ảnh bìa video TikTok trên 6 trang chủ nước ngoài bị vỡ vì `dich-trang.js` không đổi đường dẫn `data-poster` sang tuyệt đối
     → thêm vào `TT_URL`. Thêm thuộc tính mang đường dẫn file mới thì nhớ khai vào đó.
   → Máy canh: **R25(e)** (câu chữ 3 nơi + câu báo trang dịp + mọi chữ trên trang chủ, 4 trang dịp tiếng Việt và tiếng Anh: cấm "quán / Trạm xác nhận…",
     "we confirm…"; người soát độc lập bắt được trang cầu hôn còn sót câu này) + `kiem-do-luong-live.js` mục "Đơn lưu được: bảo khách nhắn
     quán, không báo xong việc". 5 thứ tiếng kia máy không soi nghĩa: dịch câu mới thì đọc lại bằng mắt. Số nước ngoài: R25(e) (đi
     WhatsApp, lời hai thứ tiếng, `href` trơn) + kịch bản `soNN` / `soNNRot` (chạy riêng: `--chi=soNN,soNNRot`).

## Trang tác giả — ĐÃ GỠ 21/10/2026 (cơ chế vẫn còn trong generator)
⚠️ **Sếp Tuấn bỏ tên người khỏi web (21/10/2026)** → không bài nào khai `author`, thư mục `tac-gia/` đã xoá,
mọi bài ký "Đội ngũ Trạm Dừng Chill" + schema author = Restaurant. Phần dưới chỉ để hiểu code còn lại trong
`generate-blog-pages.js` — **đừng dựng lại trang tác giả** trừ khi sếp bảo.
Trước đó `tac-gia/<slug>.html` (thêm 13/09/2026) là `author.url` của mọi bài có `author` trong
`data/blog-seo.js` (Google khuyến nghị author.url = "trang định danh duy nhất tác giả").
- **Vỏ trang** (head, CSS, pixel, lời mời ghé quán) viết tay theo khuôn `duong-di/`.
  Nav/footer do `generate-nav.js` + `generate-footer.js` nướng (tự nhận mọi file trong `tac-gia/`).
- **Hai vùng có mốc do `generate-blog-pages.js` ghi đè**: `TAC_GIA_JSONLD` (ProfilePage +
  BreadcrumbList) và `TAC_GIA_NOI_DUNG` (breadcrumb + tên/vai trò + thẻ bài). Sửa tay là mất.
- Generator đổi tên → slug (tên có dấu / không dấu ra cùng một slug); **có file
  `tac-gia/<slug>.html` thì mới gắn**: Person trong BlogPosting thêm `@id` + `url`, byline
  thành link `rel="author"`, trang vào sitemap. Chưa có file thì bài giữ nguyên như cũ —
  máy KHÔNG tự đẻ trang. Thêm tác giả mới = chép vỏ trang đổi tên file rồi chạy build.
- ⚠️ **ProfilePage KHÔNG khai `dateModified`**: `cap-nhat-lastmod.js` ghi đè mọi
  `dateModified` của trang trong sitemap, generator mà cũng ghi là hai máy giật ngày qua lại
  (loại lỗi R13b canh). Ngày tạo nằm ngay trong mốc `TAC_GIA_JSONLD:START ngayTao=…`.
- ⚠️ **Tiểu sử KHÔNG tự viết.** Trang chỉ có tên, vai trò (từ blog-seo.js) và bài có thật.
  Sếp gửi vài dòng tiểu sử thật thì thêm vào vỏ trang (ngoài vùng mốc).
- Critical CSS của trang chép từ `duong-di/` → sửa phông lót trong `style.css` thì sửa cả
  file này (`kiem-phong-lot.js` đã soi nó).
- Máy canh: R7e mục (h) ProfilePage có mainEntity + name; mục (i) mọi `author.url` phải
  trỏ trang có thật và `@id` khớp ProfilePage trên trang đó.
- Crawl budget hẹp (~0,9 request khám phá/ngày, xem memory crawl budget) và trang chỉ có
  link từ byline blog → Google crawl chậm là bình thường; muốn nhanh thì Yêu cầu lập chỉ mục.

## hreflang — CHỈ khai trong sitemap.xml
Rà 13/09/2026 theo tài liệu Google (localized-versions): 2 bài tiếng Anh khai
`hreflang="en"` trong HTML nhưng sitemap khai `"vi"` cho chính URL đó (generator ghi
cứng) — hai nguồn đá nhau đúng ở 2 trang dành cho khách nước ngoài. 123 bài noindex
còn khai hreflang trỏ chính nó trong khi canonical trỏ bài khác.
- Nay chỉ còn MỘT nguồn: `sitemapUrl()` trong `generate-blog-pages.js`, mã theo `_lang`
  của bài. Google coi HTML / HTTP header / sitemap là tương đương, dùng nhiều cách
  "no benefit". **Đừng thêm `<link rel="alternate" hreflang>` vào HTML** — R13d chặn.
- ~~Chưa trang nào có bản dịch ở URL riêng~~ → **từ 21/10/2026 có trang dịch sẵn 6 thứ tiếng** (mục "Đa ngôn ngữ"
  ngay dưới). Cụm hreflang HAI CHIỀU (vi + en + zh-Hans + ko + ja + ru + th, x-default = bản tiếng Anh) do
  `boSungSitemap()` trong `scripts/dich-trang.js` khai — `generate-blog-pages.js` vẫn ghi sitemap tiếng gốc trước, rồi
  gọi dich-trang.js khai cụm + thêm URL trang dịch. Hai nơi cùng chạy một hàm nên ra cùng kết quả.
- R13d: không hreflang trong HTML · URL tự khai chính nó, mã khớp `<html lang>` · mọi URL
  trong cụm phải nằm trong sitemap (index được, canonical chính nó) · liên kết hai chiều.

## Nút đặt bàn trên bài tiếng Anh — `bookHref` (21/10/2026)
Trang chủ LUÔN mở tiếng Việt (`js/i18n.js` chỉ đọc `localStorage`, không đọc `?lang=`), nên nút
Book trỏ `/#booking` đưa khách nước ngoài vào form tiếng Việt. 3 nút trong `templates/blog-post.html`
(menu · khối cuối bài · thanh dính đáy) đọc `{{BOOK_HREF}}`: pillar khai `bookHref` trong
`data/blog-seo.js` thì trỏ về đó, bài khác giữ `/#booking`. Chân trang KHÔNG đổi (generate-footer sinh).
- Đang dùng: `da-lat-restaurant-train-view-en` (URL cuối của QC Google tiếng Anh từ 26/10) →
  `#how-to-book-a-table` = mục đặt bàn qua Messenger `m.me/tiemnuongtramdungchill` · TikTok · gọi.
  ⚠️ id do `themMucLuc()` sinh từ chữ tiêu đề: đổi chữ `<h2>How to book a table</h2>` là đổi id → sửa `bookHref` theo.
- Giờ KHÔNG nhận đặt: sếp chốt 21/10/2026 giữ **17:30–19:00** như web tiếng Việt.
- GA4/pixel không đếm bấm `m.me` (bộ nghe chung trong `js/utils.js` chỉ bắt tel / zalo.me / facebook.com).
- R8d (`seo-geo-verify.js`) coi `m.me` là kênh của quán, không phải nguồn trích.
- Từ 21/10/2026 có trang dịch sẵn `/en/` (mục "Đa ngôn ngữ" ngay dưới): bài gốc tiếng Anh KHÔNG khai `bookHref` thì
  `suaBaiGocTiengAnh()` đổi `/#booking` → `/en/#booking` (form tiếng Anh). Mục "How to book" của bài này ghi số gọi "dùng được
  cả WhatsApp" (sếp chốt trang nước ngoài dùng WhatsApp thay Zalo — R33 mục (h) chặn chữ "Zalo" trên bài gốc tiếng Anh).

## Đa ngôn ngữ — trang DỊCH SẴN 6 thứ tiếng (21/10/2026)
Sếp Tuấn: *"chế độ chuyển ngôn ngữ là bài viết được dịch sẵn chứ không phải Google dịch, nhiều ngôn ngữ lên"*.
Chốt: **en · zh (giản thể) · ko · ja · ru · th**, dịch **toàn bộ 25 URL đang index** (123 bài noindex không dịch).
Trước đó: nút EN đổi chữ giao diện bằng JS trên cùng URL ở 5 trang, Google chỉ thấy tiếng Việt, bài blog không dịch.
- **Mỗi thứ tiếng một thư mục**: `/en/`, `/zh/`… chép cấu trúc trang gốc (`/en/menu.html`, `/zh/blog/hen-ho-da-lat.html`).
  2 bài viết GỐC tiếng Anh (`blog/da-lat-cho-nguoi-nuoc-ngoai.html`, `blog/da-lat-restaurant-train-view-en.html`) không
  có bản `/en/` — 5 thứ tiếng còn lại dịch từ tiếng Anh.
- **Bài gốc tiếng Anh ở `/blog/` (3 bài, kể cả `sunset-bbq-da-lat-guide` noindex) cũng là trang cho khách nước ngoài**
  nhưng do generate-blog-pages.js dựng bằng khuôn bài Việt → `suaBaiGocTiengAnh()` trong dich-trang.js sửa tại chỗ sau
  mỗi lượt build: link nội bộ trỏ bản `/en/` (nav, breadcrumb, thẻ gợi ý, nút đặt bàn), liên hệ WhatsApp + `+84`.
  Câu trong dữ liệu (`blog-seo.js`) đã đổi Zalo → WhatsApp 21/10/2026. ⚠️ Vì file đó vừa bị sửa vừa là CÂU NGUỒN cho 5
  thứ tiếng, `chuanBiNguon()` áp cùng `lienHeNuocNgoai()` trước khi tách câu — bỏ bước đó là khoá câu đổi qua lại giữa
  hai lượt build và bản dịch "mất". `vietLaiUrl()` coi link `/en/x` như trỏ trang nguồn `x`.
- **Máy sinh: `scripts/dich-trang.js`** (bundle-js.js gọi 2 lần — trước cắt phông và cuối build; generate-blog-pages.js
  gọi cuối). Trang dịch = trang gốc ĐÃ BUILD (đủ nav, footer, vân tay, critical CSS) + thay chữ theo từ điển. Nên sửa
  giao diện/chữ tiếng Việt xong chỉ cần build lại. **ĐỪNG sửa tay file trong `en/ zh/ ko/ ja/ ru/ th/`** — mất ở lần build sau.
- **Từ điển: `data/ban-dich/<mã>.json`** — khoá = câu gốc đã chuẩn hoá, thẻ nội dòng thay bằng chỗ giữ chỗ `<a1>…</a1>`,
  `<strong2>…</strong2>`, `<img3/>` (máy trả lại href/class từ bản gốc, người dịch không làm gãy link được).
  Bộ tách câu: `scripts/dich/phan-tich.js` (tự viết, không thư viện — package.json bị gitignore). Câu chỉ khác chữ số
  ("Cập nhật 19/10/2026", "7.344 đánh giá") **tự suy** từ bản dịch cũ, không phải dịch lại khi đổi số đánh giá/ngày.
- **Sửa chữ tiếng Việt → câu đó thành "thiếu" ở 6 thứ tiếng.** Trang dịch đã có thì vẫn sinh lại (câu thiếu tạm lấy
  tiếng Anh) và **R33 báo đỏ** tới khi dịch xong. Quy trình:
  `node scripts/dich-trang.js --bao-cao` → `--xuat <mã> plans/ban-dich` → dịch file `<mã>-NN.json` thành `<mã>-NN.dich.json`
  (`{ "id": "bản dịch" }`) → `--kiem <file> <mã>` (0 lỗi) → `--nap <file> <mã>` → build lại.
  Chuẩn dịch + bảng thuật ngữ + tên món: **`data/ban-dich/HUONG-DAN.md`**. Bộ kiểm: `scripts/dich/kiem-ban-dich.js`
  (chỗ giữ chỗ, chữ số — "0989.765.070" và "+84 989 765 070" tính là một số, từ cấm "duy nhất / số một" 6 thứ tiếng,
  setup không hoa tươi / nến).
- **Soát thống nhất thuật ngữ** (21/10/2026 đã làm đủ 6 thứ tiếng — mỗi phần một người dịch nên cùng một món có 3–4 cách
  gọi): `node scripts/dich/xuat-soat.js <mã> [--tru <file soát cũ>] [--ten <tên>]` xuất câu có tên món / dãy bàn / câu xác
  nhận… (khớp KHÔNG phân biệt hoa thường; bản đầu phân biệt nên sót "Bò Tảng", "lẩu gà lá é"); người soát nộp
  `soat-<mã>.dich.json` chỉ gồm câu sửa → `--nap`. File đã nạp cất trong `plans/ban-dich/da-nap/` (gitignore).
- **Meta description có bản rút gọn riêng**: khoá `@meta <câu gốc>` trong từ điển được ưu tiên cho thẻ description /
  og:description / twitter:description. Câu gốc ~160 ký tự Việt dịch ra tiếng Anh/Nga thành 175–220 ký tự (vượt khung
  R19), mà 18/19 câu đó CŨNG là đoạn mở đầu bài → rút bản dịch chung là cắt luôn đoạn văn. Không có `@meta` thì dùng
  bản thường. Nhớ số `0989.765.070` sẽ thành `+84 989 765 070` (+3 ký tự) sau khi sinh trang.
- **Nhãn nút trên trang dịch phải vừa MỘT dòng ở màn 360px** — bản Nga/Nhật đầu tiên ("Забронировать столик для охоты за
  поездом") xuống 2 dòng, đẩy nút đặt bàn ra khỏi màn đầu. `css/dip-landing.css` có 2 rule riêng cho
  `html:not([lang="vi"])`: ≤480px dòng giá `.dip-pricing-range` 1,45rem / `.dip-pricing-mid` 2rem (đơn vị "越南盾",
  "донгов", "ดอง" dài hơn "đ" → tràn mép 14–25px) · ≤400px h1 hero 1,7rem (h1 dịch dài hơn → nút đặt bàn khuất màn đầu
  iPhone mini). Rà 21/10/2026: 24 trang dịp dịch × 5 máy, 0 tràn mép, 0 nút khuất (trừ iPhone SE đời 1 — bản Việt cũng khuất).
- **Luật nội dung khác bản Việt** (sếp chốt 21/10/2026): trang nước ngoài dùng **WhatsApp cùng số 0989.765.070** thay Zalo
  (link Zalo của quán — Zalo OA (#60) lẫn số cũ — tự đổi `wa.me/84989765070`; chữ "Zalo" người dịch đổi); quán **trả lời bằng tiếng
  Anh** trong 15 phút, trong giờ mở cửa (khách bấm Gửi trong WhatsApp trước, #61); số gọi hiện `+84 989 765 070` + `tel:+84989765070`; tin nhắn WhatsApp gửi quán
  luôn tiếng Anh (`LUON_TIENG_ANH` trong `scripts/ngon-ngu.js`); địa chỉ: tiếng Anh viết không dấu, thứ tiếng khác giữ
  nguyên tiếng Việt (đưa tài xế xem). Form đặt bàn nhận số quốc tế 8–15 chữ số; ghi chú gửi quán có tiền tố `[EN]`, `[ZH]`…
- **Không dịch**: thực thể dùng chung `Restaurant/Organization/WebSite` trong JSON-LD (một `@id` duy nhất — bug #11) giữ
  y bản Việt; tên quán `Tiệm Nướng Trạm Dừng Chill`; pixel (`content_name` giữ tiếng Việt cho báo cáo gộp).
- **Ô chọn ngôn ngữ** `<details class="chon-ngon-ngu">` (mốc `NGON-NGU:START/END`, máy điền link theo từng trang, có trên
  mọi trang kể cả bài noindex → trỏ trang chủ các tiếng). Nằm trong `<nav>` nên dấu vân lastmod không tính. Nút vẫn mang
  class `.lang-toggle` (critical CSS trang chủ có sẵn); thứ tiếng chưa có trang nào thì không hiện.
- **JS lúc chạy**: ngôn ngữ = `<html lang>` của trang (`maNgonNgu()` trong utils.js), không còn localStorage `lang`.
  Chữ JS gán lúc chạy lấy từ `dist/chu-<mã>.js` (sinh từ `data/translations.js` vi + từ điển — chỉ các khoá JS thật sự
  đọc, `KHOA_CHAY`). Trang Blog dịch đọc `dist/bai-viet-<mã>.js`. **Thêm chữ JS mới → thêm khoá vào translations.js
  (vi + en) và gọi `t('khoá', 'mặc định')`**, đừng viết chuỗi tiếng Việt cứng (trang dịch sẽ hiện tiếng Việt).
- **Phông**: Inter/Playfair/Dancing Script chỉ có Latin + Việt → chữ Hán/Hàn/Thái dùng phông máy; `cssPhong()` trong
  ngon-ngu.js chèn `:root:lang(zh){--font-body:…}` (đúng phông theo tiếng: cùng chữ Hán, Trung và Nhật vẽ khác nhau).
  Chữ Hán/Hàn/Thái/Kirin lọt vào bộ quét của cat-phong.js KHÔNG làm phông đổi (phông không có glyph đó) — nhưng chữ
  Latin lạ trong bản dịch (é, ’, «») thì có.
- **Ngày sửa**: trang dịch MANG ngày của trang gốc. `cap-nhat-lastmod.js` không lấy dấu vân trang dịch; trang gốc đổi
  ngày thì mọi bản dịch đổi theo + báo IndexNow cùng lượt.
- Thử bộ sinh khi chưa có bản dịch: `DICH_GIA=1 node scripts/dich-trang.js` (bọc câu gốc trong «») — **xong phải xoá
  `en/ zh/ ko/ ja/ ru/ th/` + `dist/chu-*.js` + `dist/bai-viet-*.js` rồi chạy lại không biến**.
- Máy canh **R33**: đủ câu · bản dịch qua bộ kiểm · khuôn trang (lang, canonical, og, chu-<mã>.js đúng vân tay, ô chọn
  ngôn ngữ) · 0 link Zalo + 0 chữ "Zalo" + tel:+84 (icon chữ "Zalo" ở footer cũng phải thành icon WhatsApp) · không đoạn
  chữ nào quá nửa là tiếng Việt (đo theo CHỮ CÁI từng đoạn — bản đầu đo tỉ lệ cả trang thì báo nhầm tên món "bánh căn",
  địa danh "Cầu Đất" và trang chữ Hán; chữ trong ngoặc sau bản dịch là cố ý) · link nội bộ tuyệt đối, trỏ bản dịch cùng
  tiếng · số trang dịch trong sitemap = trên đĩa · (h) bài gốc tiếng Anh: không Zalo, số +84, link trỏ `/en/`.
  R19 (meta description) đo theo khung từng tiếng (zh/ja 35–90 ký tự…), R7e (video) + R19 so trùng trong CÙNG thứ tiếng,
  R31 tính đoạn mùa riêng từng tiếng. R8m nhận "cùng chủ" ở 6 thứ tiếng (trang dịch soi cả 80 ký tự TRƯỚC link — tiếng
  Trung/Nhật/Hàn/Thái đặt cụm đó trước tên quán). R18 + R24 nhận link `/en/` trên bài gốc tiếng Anh.
  `check-facts.js` (21/10/2026): điểm aggregateRating chỉ xét khi khoá "…Rating" gần nhất là aggregateRating — JSON-LD
  trang dịch in giãn dòng nên điểm 5 của review lẻ từng bị báo nhầm. `generate-menu.js` ghi cứng "Hơn 70 món" (trước tự
  tính "hơn 80 món" từ 81 món, lệch chữ trên trang + lệch quy ước, build còn ghi đè chỗ sửa tay).

## Phông đã cắt nhỏ — bản gốc nằm ở `assets/fonts/_goc/`
`scripts/cat-phong.js` (bundle-js.js gọi sẵn, chạy CUỐI cùng) cắt 8 file .woff2
xuống đúng những ký tự site thật sự dùng: **160,2 KB → 109,0 KB**. Bộ ký tự gom
từ chính nội dung — mọi trang .html + cả 2 ngôn ngữ trong `data/translations.js`
— nên thêm chữ mới rồi build lại là tự khớp.
- ⚠️ **Luôn cắt TỪ `_goc/`, không bao giờ cắt từ file đã cắt.** Cắt lại từ bản đã
  cắt thì glyph đã bỏ mất vĩnh viễn. Đừng xoá thư mục `_goc`.
- ⚠️ **Phải giữ dấu cách (mã 32) và no-break space (160) trong bộ ký tự.** Bản đầu
  lọc `> 32` để bỏ ký tự điều khiển, mà 32 chính là dấu cách → phông không có
  glyph khoảng trắng. `kiem-phong-lot.js` bắt được ngay: bề rộng "Trạm Dừng Chill"
  tụt 324px → 297px và size-adjust lệch 82,92% → 81,97%.
- Cắt glyph **KHÔNG** đổi số đo glyph còn lại — đã kiểm bằng thí nghiệm: cắt với
  tập ký tự cực rộng cho ra đúng 82,92% và 324px như bản gốc. Nên bộ số size-adjust
  của phông lót vẫn đúng nguyên, **không sinh CLS**. Khác hẳn phương án "hoãn tải
  phông" — cái đó dời thời điểm swap và có thể làm CLS của khách thật tệ đi, nên
  đã bị loại.
- `.gitignore` chặn `package.json`, nên máy vừa clone sẽ không có `subset-font`.
  Script tự bỏ qua bước cắt trong trường hợp đó (phông đã cắt nằm sẵn trong git).
  Cài lại: `npm install --save-dev subset-font`
- ⚠️ **Bộ ký tự phải gom cả: entity đã giải mã (`&times;` → ×), `content:"−"`
  trong CSS, chữ JS gán lúc chạy (✓/✗ của toast), thuộc tính placeholder/value.**
  Bản đầu chỉ quét chữ giữa các thẻ HTML nên dấu − (FAQ) và × (đóng lightbox)
  rơi về Arial — rà soát 02/09/2026 bắt được. cat-phong.js nay quét thô cả
  css/ + js/ + components/ kèm giải mã escape.
- ⚠️ **Chú thích tiếng Việt trong `css/` `js/` `components/` CŨNG lọt vào bộ ký tự.**
  `cat-phong.js` cố ý quét thô để không sót chữ JS gán lúc chạy, nên nó không phân
  biệt được chú thích với nội dung thật. Hệ quả: viết comment có dấu là phông subset
  nhích lên vài chục byte, và `git status` hiện 4 file .woff2 đổi sau khi build —
  **đó là bình thường, cứ commit kèm**, đừng tưởng build hỏng. Chỉ đáng bận tâm nếu
  chú thích mang ký tự lạ (×, −, emoji) mà nội dung site không hề dùng.
- **Sau khi đổi phông hay đổi nhiều chữ → chạy `node scripts/kiem-phong-lot.js`.**

## Phông lót chống CLS — sửa thì sửa cả 6 chỗ
`css/style.css` khai 3 `@font-face` tên `*Fallback` (Inter / Dancing Script /
Playfair) trỏ vào phông máy sẵn có kèm `size-adjust`, để lúc phông thật chưa về
chữ vẫn chiếm đúng bề rộng → **không đổi số dòng → không nhảy layout**.
Đây mới là thứ chữa CLS; tự chứa phông (31/07) chỉ bỏ được chặng gstatic.
- Cả 3 khối này **được chép vào critical CSS inline** của `index/menu/blog/404/
  duong-di/chinh-sach-du-lieu` (6 file từ 02/11/2026, #55) — vì lúc dễ nhảy nhất là lúc CSS async chưa về. Sửa `style.css` mà
  quên 5 file kia là công cốc. (13/09–21/10/2026 có thêm file thứ 6 là trang tác giả, nay đã gỡ.)
- Bộ số **không được tự nghĩ**: tính từ bảng `cmap`+`hmtx` trong chính file
  `.woff2`, cân theo tần suất ký tự thật của trang (tiếng Việt lệch hẳn tiếng Anh).
- Đổi phông / đổi subset / đổi nhiều chữ hero → chạy `node scripts/kiem-phong-lot.js`
  (chạy tay, cần Arial+Georgia của Windows, KHÔNG nằm trong build).
- Cùng 6 file đó còn giữ rule **dựng chữ nhanh** (mốc `CHU-NHANH`, tắt kerning + ligature — bug #24).
  Gỡ hay đổi rule trong `style.css` thì đổi cả 6 bản inline, không thì chữ phông lót bị dựng lại lúc
  CSS async về. R8q canh.

## Flow đặt bàn
```
tramdungchill.vn (form đặt bàn inline trên homepage, KHÔNG có route /dat-ban riêng)
  → Apps Script (deployment AKfycbz46uJ..., version 18 — có sendToApp forward sang app DB)
    ├→ Google Sheet (lưu trữ)
    ├→ Telegram bot → chat của sếp Tuấn
    └→ VPS webhook → OpenClaw → Zalo nhóm "Đội Tư Vấn"
  → 23:00 daily: dailySummary() gửi báo cáo Telegram + Zalo
```
Số bot, chat ID, IP + cổng + mật mã VPS: `.claude/thong-tin-noi-bo.md` (không lên git).

## Apps Script — các hàm chính
- `doPost(e)` — nhận data từ website
- `saveToSheet(data)`, `sendTelegram(data)`, `sendZaloGroup(data)`
- `fixDashboard()`, `dailySummary()`, `setupTriggers()`

## VPS Webhook
IP, cổng, mật mã, tên tiến trình PM2, đường dẫn script, mã nhóm Zalo: `.claude/thong-tin-noi-bo.md` (gỡ khỏi
file này 21/10/2026 — repo công khai). ⚠️ Mật mã cũ đã lộ trong lịch sử git → nên đổi.

## Quy trình sửa code (sếp Tuấn ưu tiên)
1. Edit local
2. Chạy `node scripts/bundle-js.js` để build
3. `git add` files cần thiết (KHÔNG `git add -A`)
4. `git commit` với message tiếng Việt mô tả "tại sao"
5. `git push` lên `main` → GitHub Pages tự deploy
6. Verify trên https://tramdungchill.vn (cache có thể delay 1-2 phút)

## Task ưu tiên còn dang dở (chờ sếp chọn A/B/C)
**Roadmap SEO 90 ngày 26/10/2026 → 24/01/2027:** `docs/roadmap-seo-90-ngay.md` (soạn 24/10/2026, chờ sếp duyệt) —
mốc xuất phát có số, lịch 13 tuần, việc chỉ sếp làm được. Đọc file đó trước khi đề xuất việc SEO mới.

⏸ **Core Update 11/2026 — tạm dừng sửa HÀNG LOẠT từ 10/11 tới khi đọc xong số (~10/12/2026)** (ghi 11/11/2026).
Không đổi trạng thái 123 bài noindex, không sửa hàng loạt title/meta/H1/URL/link nội bộ. Sửa sai sự thật, INP, trang
mùa lễ đã lên lịch vẫn làm. Mốc so (03/11–09/11 ↔ tuần thứ 2 sau khi Google báo xong), cách đọc, sự kiện cùng lúc:
`docs/search-console.md` mục 2.7.

**P1 (CAO):**
- ✅ Cài Facebook Pixel — ĐÃ XONG
- ⏳ Phân tích Facebook Ads / TikTok Ads Manager
- ⏳ Export Pancake data phân tích
- ⏳ CAPI Facebook (đợi traffic)

**P2 (TRUNG BÌNH):**
- Tối ưu SEO Local (schema, keyword, meta)
- Thêm blog content ("5 quán nướng đẹp Đà Lạt 2026"...)
- Live Chat Zalo trên website
- Setup n8n auto kéo Messenger
- UTM link cho từng KOL

**P3 (THẤP):**
- PWA (add to home screen)
- Loyalty/Reward system

**Why:** Sếp chưa chọn ưu tiên (tăng đặt bàn / SEO / quảng cáo).
**How to apply:** Khi tiếp tục việc website, hỏi lại sếp muốn focus mảng nào trước.

## Anti-Hallucination (BẮT BUỘC)
🚫 KHÔNG bịa số liệu, ROAS, traffic
✅ Tag confidence: 🟢 XÁC NHẬN / 🟡 ƯỚC TÍNH / 🔴 GIẢ ĐỊNH
✅ Verify code hiện tại trước khi assert (memory có thể outdated)

## Liên kết
- **Working directory marketing AI:** `g:/My Drive/09 - Tool/Claude/Tram-dung-chill/` (chứa CLAUDE.md đầy đủ về 9 agents marketing, brand voice, đối thủ)
- **Memory chính:** `C:/Users/Lenovo/.claude/projects/g--My-Drive-09---Tool-Claude-Tram-dung-chill/memory/`
