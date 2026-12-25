# Trang do máy sinh: footer, nav, menu ảnh, vân tay

> Đọc trước khi sửa footer, nav, menu ảnh lật, thẻ gợi ý tải trước, service worker, hay chính các script sinh trang.
> Tách nguyên văn từ `CLAUDE.md` ngày 24/12/2026. «#N» / «bug #N» trong mã nguồn là số mục ở đây (tra tệp: `README.md`).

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

## Lỗi đã sửa — đừng làm lại

1. **Language switcher EN/VI hỏng** → Fix: đổi `const TRANSLATIONS` thành `var TRANSLATIONS`

2. **`scripts/generate-blog-pages.js`:** `const BLOG_ARTICLES` không expose vào vm sandbox → append `;this.BLOG_ARTICLES = BLOG_ARTICLES;` sau dataSource trước khi `runInNewContext`
